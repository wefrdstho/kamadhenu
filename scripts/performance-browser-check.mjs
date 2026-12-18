import fs from 'node:fs/promises';

export async function verifyPerformance({send,evaluate,navigate,waitFor,record,socket}) {
  const label=process.argv.includes('--before')?'before':'after';
  const report={label,browser:await send('Browser.getVersion'),configuration:{width:390,height:844,dpr:1,cpu:4,latency:150,download:200000,upload:93750,cache:'cleared and disabled',runs:5},runs:[]};
  await send('Network.setCacheDisabled',{cacheDisabled:true});
  await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});
  await send('Emulation.setCPUThrottlingRate',{rate:4});
  await send('Network.emulateNetworkConditions',{offline:false,latency:150,downloadThroughput:200000,uploadThroughput:93750});
  const requests=[];
  const listener=event=>{const e=JSON.parse(event.data);if(e.method==='Network.requestWillBeSent')requests.push({url:e.params.request.url,priority:e.params.request.initialPriority,time:e.params.timestamp});};
  socket.addEventListener('message',listener);
  await send('Page.addScriptToEvaluateOnNewDocument',{source:`window.__loadQA={lcp:null,shifts:[],longtasks:[]};new PerformanceObserver(l=>{let e=l.getEntries().at(-1);window.__loadQA.lcp={time:e.startTime,url:e.url,tag:e.element?.tagName};}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(let e of l.getEntries())if(!e.hadRecentInput)window.__loadQA.shifts.push({time:e.startTime,value:e.value});}).observe({type:'layout-shift',buffered:true});new PerformanceObserver(l=>{for(let e of l.getEntries())window.__loadQA.longtasks.push({start:e.startTime,duration:e.duration});}).observe({type:'longtask',buffered:true});`});
  for(let i=0;i<5;i++) {
    requests.length=0;
    const trace=[];
    const collect=event=>{const e=JSON.parse(event.data);if(e.method==='Tracing.dataCollected')trace.push(...e.params.value);};
    socket.addEventListener('message',collect);
    if(i===0)await send('Tracing.start',{categories:'devtools.timeline,loading,blink.user_timing',transferMode:'ReportEvents'});
    await send('Network.clearBrowserCache');await send('Page.bringToFront');await navigate('/');
    await waitFor(()=>evaluate("window.__loadQA.lcp?.url?.includes('hero')"),'hero LCP',20000);
    await new Promise(r=>setTimeout(r,3500));
    const sample=await evaluate(`({metrics:window.__loadQA,navigation:performance.getEntriesByType('navigation')[0].toJSON(),resources:performance.getEntriesByType('resource').map(e=>e.toJSON()),images:[...document.images].map(i=>({src:i.currentSrc,width:i.naturalWidth,height:i.naturalHeight,priority:i.fetchPriority,loading:i.loading})),fonts:document.fonts.status})`);
    sample.requests=[...requests];report.runs.push(sample);
    if(i===0){await send('Tracing.end');await new Promise(r=>setTimeout(r,500));await fs.writeFile('docs/phase5c-'+label+'-load-trace.json',JSON.stringify({traceEvents:trace}));}
    socket.removeEventListener('message',collect);
  }
  socket.removeEventListener('message',listener);
  const times=report.runs.map(r=>r.metrics.lcp.time).sort((a,b)=>a-b);report.medianLcpMs=times[2];
  await fs.writeFile('docs/phase5c-'+label+'-performance.json',JSON.stringify(report,null,2));
  await send('Emulation.setCPUThrottlingRate',{rate:1});await send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});await send('Network.setCacheDisabled',{cacheDisabled:false});
  record('Five cold simulated mobile load measurements retained',report.runs.length===5);
  console.log('Mobile '+label+' LCP median: '+report.medianLcpMs+'ms');
}
