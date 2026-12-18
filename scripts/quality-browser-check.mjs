import fs from 'node:fs/promises';

export async function verifyQuality({ send, evaluate, navigate, waitFor, record, key }) {
  const report = { environment: 'Local static preview, headless Chrome / SwiftShader, cold browser cache, lab measurements only', loads: [], accessibility: [], console: [] };
  report.browser = await send('Browser.getVersion');
  await send('Log.enable');
  await send('Network.setCacheDisabled', {cacheDisabled: true});
  await send('Page.addScriptToEvaluateOnNewDocument', {source: `
    window.__quality = {lcp: null, cls: 0, events: [], supported: PerformanceObserver.supportedEntryTypes};
    let session = 0, start = 0, last = 0;
    if (PerformanceObserver.supportedEntryTypes.includes('largest-contentful-paint')) new PerformanceObserver(list => { const e = list.getEntries().at(-1); window.__quality.lcp = {ms:e.startTime,element:e.element?.tagName,url:e.url}; }).observe({type:'largest-contentful-paint',buffered:true});
    if (PerformanceObserver.supportedEntryTypes.includes('layout-shift')) new PerformanceObserver(list => { for (const e of list.getEntries()) {if(e.hadRecentInput)continue;if(e.startTime-last>1000||e.startTime-start>5000){session=0;start=e.startTime;}last=e.startTime;session+=e.value;window.__quality.cls=Math.max(window.__quality.cls,session);} }).observe({type:'layout-shift',buffered:true});
    if (PerformanceObserver.supportedEntryTypes.includes('event')) new PerformanceObserver(list => {for(const e of list.getEntries())if(e.interactionId)window.__quality.events.push({name:e.name,duration:e.duration,interactionId:e.interactionId});}).observe({type:'event',buffered:true,durationThreshold:16});
  `});
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
  for (const [profile,width,height,throttled] of [['desktop',1440,1000,false],['mobile-lab',390,844,true]]) {
    await send('Emulation.setDeviceMetricsOverride', {width,height,deviceScaleFactor:1,mobile:false});
    await send('Emulation.setCPUThrottlingRate', {rate:throttled?4:1});
    await send('Network.emulateNetworkConditions', {offline:false,latency:throttled?150:0,downloadThroughput:throttled?200000: -1,uploadThroughput:throttled?93750:-1});
    for (const route of ['/', '/portfolio/', '/contact/']) {
      await send('Network.clearBrowserCache');
      await send('Page.bringToFront');
      await navigate(route);
      await evaluate("Promise.all([...document.images].filter(image => image.loading !== 'lazy').map(image => image.decode().catch(() => {})))");
      await waitFor(()=>evaluate('window.__quality?.lcp !== null'), 'LCP candidate', 10000).catch(()=>{});
      await pause(throttled?3500:1500);
      const load = await evaluate(`({metrics:window.__quality,resources:performance.getEntriesByType('resource').map(e=>({path:new URL(e.name).pathname,type:e.initiatorType,transfer:e.transferSize,encoded:e.encodedBodySize,decoded:e.decodedBodySize})),navigation:performance.getEntriesByType('navigation').map(e=>({transfer:e.transferSize,encoded:e.encodedBodySize,domContentLoaded:e.domContentLoadedEventEnd,load:e.loadEventEnd}))})`);
      report.loads.push({profile,route,configuration:{width,cpuSlowdown:throttled?4:1,latencyMs:throttled?150:0,downloadBytesPerSecond:throttled?200000:null},...load});
      const audit = await evaluate(`(() => {
        const visible = e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
        const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(e=>({level:Number(e.tagName[1]),text:e.textContent.trim()}));
        const skips = headings.filter((e,i)=>i && e.level > headings[i-1].level+1);
        const links = [...document.querySelectorAll('a[href],button')].filter(visible);
        return {headings,skips,unnamed:links.filter(e=>!e.getAttribute('aria-label')&&!e.textContent.trim()&&!e.querySelector('img[alt]:not([alt=""])')).map(e=>e.outerHTML.slice(0,120)),duplicateIds:[...document.querySelectorAll('[id]')].map(e=>e.id).filter((id,i,ids)=>ids.indexOf(id)!==i),unsafeBlank:[...document.querySelectorAll('a[target="_blank"]')].filter(e=>!e.rel.includes('noopener')||!e.rel.includes('noreferrer')).length,smallTargets:links.filter(e=>{const r=e.getBoundingClientRect();return r.width<24||r.height<24}).map(e=>({text:e.textContent.trim(),width:e.getBoundingClientRect().width,height:e.getBoundingClientRect().height})),missingLabels:[...document.querySelectorAll('input,select,textarea')].filter(e=>!e.labels?.length).map(e=>e.id),hiddenFocusable:[...document.querySelectorAll('[hidden] a')].filter(e=>e.getClientRects().length).length};
      })()`);
      report.accessibility.push({profile,route,...audit});
      record(profile+route+': named controls, unique ids and safe links', !audit.unnamed.length && !audit.duplicateIds.length && !audit.unsafeBlank && !audit.missingLabels.length && !audit.hiddenFocusable);
      // Real CDP keyboard input produces trusted events; too few samples for field INP.
      if(route==='/portfolio/') {
        await evaluate("document.querySelector('[data-category=\"pre-wedding\"]').focus()");
        await key('Enter','Enter',13);
        await waitFor(()=>evaluate("document.querySelectorAll('.project-preview').length===1"),'quality keyboard filter');
        await pause(250);
        report.loads.at(-1).sampledInteractionEvents = await evaluate('window.__quality.events');
      }
      const ax = await send('Accessibility.getFullAXTree');
      report.accessibility.at(-1).axNodeCount = ax.nodes.length;
      report.accessibility.at(-1).axUnnamedControls = ax.nodes.filter(node=>!node.ignored&&['button','link','textbox','combobox'].includes(node.role?.value)&&!node.name?.value).map(node=>node.role.value);
      record(profile+route+': AX controls have names',!report.accessibility.at(-1).axUnnamedControls.length);
    }
  }
  await send('Emulation.setCPUThrottlingRate',{rate:1});
  await send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  await send('Network.setCacheDisabled',{cacheDisabled:false});
  const luminance = hex => {
    const rgb = hex.match(/[a-f0-9]{2}/gi).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
    return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722;
  };
  report.contrast = [];
  for (const bg of ['0c0b0e','35151d','1c171b']) for (const fg of ['f5ede0','d9b76f','bfb3b1']) {
    const values=[luminance(bg),luminance(fg)].sort((a,b)=>b-a);const ratio=(values[0]+.05)/(values[1]+.05);
    report.contrast.push({foreground:fg,background:bg,ratio});record('Text contrast '+fg+'/'+bg,ratio>=4.5);
  }
  await fs.writeFile('docs/phase4b-quality-results.json' ,JSON.stringify(report,null,2));
}
