import fs from 'node:fs/promises';
import sharp from 'sharp';

export async function verifyPhotoContrast({send,evaluate,navigate,record}) {
  const results=[];
  const luminance=rgb=>{const a=rgb.map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2];};
  for(const width of [390,1440]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false});
    await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await navigate('/');
    await evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')");
    await evaluate("Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))");
    for(const selector of ['.home-hero h1 em','.home-hero-copy p','.hero-visual figcaption','.home-hero .home-booking','.home-hero .text-link','.film-status','.film-caption','.home-enquiry .home-booking']) {
      const detail=await evaluate(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});e.scrollIntoView({block:'center',behavior:'instant'});const r=e.getBoundingClientRect(),s=getComputedStyle(e);window.__contrastElement=e;return {color:s.color,fontSize:parseFloat(s.fontSize),style:e.getAttribute('style'),clip:{x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1}}})()`);
      const captures=[];
      for(const color of ['transparent','#000','#fff']) {
        await evaluate(`window.__contrastElement.style.setProperty('color',${JSON.stringify(color)},'important')`);
        await new Promise(r=>setTimeout(r,30));
        const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false,clip:detail.clip});captures.push(await sharp(Buffer.from(shot.data,'base64')).removeAlpha().raw().toBuffer());
      }
      await evaluate(`window.__contrastElement.setAttribute('style',${JSON.stringify(detail.style??'')})`);
      const foreground=detail.color.match(/[\d.]+/g).slice(0,3).map(Number),fg=luminance(foreground);let min=Infinity,pixels=0;
      for(let i=0;i<captures[0].length;i+=3){if(Math.max(...[0,1,2].map(c=>Math.abs(captures[2][i+c]-captures[1][i+c])))<230)continue;const bg=luminance([...captures[0].subarray(i,i+3)]);const ratio=(Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05);min=Math.min(min,ratio);pixels++;}
      const threshold=detail.fontSize>=24?3:4.5;
      results.push({width,selector,color:detail.color,fontSize:detail.fontSize,threshold,minimumSampledRatio:pixels?min:null,opaqueGlyphPixels:pixels,passes:pixels>0&&min>=threshold});
    }
  }
  await send('Emulation.setEmulatedMedia',{features:[]});
  await fs.writeFile('docs/phase5c-photo-contrast.json',JSON.stringify({method:'Same-position browser captures with text transparent/black/white; sample original background at >=90% opaque glyph pixels, actual rendered photos/shading preserved. Not a full WCAG audit.',results},null,2));
  record('All 16 scoped rendered contrast samples meet their thresholds', results.length===16 && results.every(sample=>sample.passes));
}
