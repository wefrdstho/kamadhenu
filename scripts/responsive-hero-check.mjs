import fs from 'node:fs/promises';

export async function verifyResponsiveHero({send,evaluate,navigate,waitFor,record}) {
  const results=[];
  for(const [width,dpr,expected] of [[390,1,'hero-900.webp'],[390,2,'hero.webp'],[768,1,'hero-900.webp'],[1440,1,'hero.webp']]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:dpr,mobile:false});
    await navigate('/');
    await waitFor(()=>evaluate("!!document.querySelector('.hero-visual img')?.complete"),'hero ready');
    const result=await evaluate("(()=>{const i=document.querySelector('.hero-visual img');return {src:i.currentSrc,priority:i.fetchPriority,box:{width:i.getBoundingClientRect().width,height:i.getBoundingClientRect().height}}})()");
    results.push({width,dpr,expected,...result});record(width+'px DPR '+dpr+': correct hero resolution',result.src.endsWith('/'+expected)&&result.priority==='high');
    await evaluate("document.querySelector('.home-film-image').scrollIntoView({behavior:'instant',block:'center'})");
    await waitFor(()=>evaluate("document.querySelector('.home-film-image img').naturalWidth > 0"),'film poster ready');
    result.filmPoster=await evaluate("document.querySelector('.home-film-image img').currentSrc");
    record(width+'px DPR '+dpr+': film poster reuses the hero source',result.filmPoster===result.src);
    if(dpr===2) await evaluate("window.scrollTo({top:0,behavior:'instant'})");
    if(dpr===2){const capture=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await fs.writeFile('docs/screenshots/phase5c/after/mobile-hidpi-viewport.png',Buffer.from(capture.data,'base64'));}
  }
  await fs.writeFile('docs/phase5c-responsive-hero.json',JSON.stringify(results,null,2));
}
