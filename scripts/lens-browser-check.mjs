import fs from "node:fs/promises";
import { gzipSync } from "node:zlib";

export async function verifyLens({ send, evaluate, navigate, waitFor, key, record, socket, evidencePhase = "phase2b" }) {
  const evidence = { renderer: "Headless Chrome, explicitly forced ANGLE SwiftShader software rendering", measurements: {} };
  const pause = (ms) => new Promise((done) => setTimeout(done, ms));
  const screenshot = async (name) => {
    // Capture interactive scenes in the real viewport. Full-document captures can
    // temporarily resize Chrome's emulated viewport and perturb media/visibility policy.
    if (name === "desktop-camera" || name === "desktop-focus" || name === "desktop-story" || name === "tablet-optical-study") {
      const result = await send("Page.captureScreenshot", {format:"png",captureBeyondViewport:false});
      await fs.writeFile(`docs/screenshots/${evidencePhase}/` + name + ".png", Buffer.from(result.data,"base64"));
      return;
    }
    const selector = name === "tablet-optical-study" ? ".lens-stage" : "#through-the-lens";
    const clip = await evaluate(`(() => {
      const box = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();
      return {x:box.x+scrollX,y:box.y+scrollY,width:box.width,height:box.height,scale:1};
    })()`);
    const result = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip });
    await fs.writeFile(`docs/screenshots/${evidencePhase}/` + name + ".png", Buffer.from(result.data, "base64"));
  };
  const stats = () => evaluate("({...document.querySelector('#through-the-lens canvas')?.__lensStats})");
  const reveal = async () => {
    await evaluate("document.querySelector('#through-the-lens').scrollIntoView({block:'center',behavior:'instant'})");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensActive === 'true'"), "scene intersection");
  };
  const activate = async (click = false) => {
    if (click) await evaluate("document.querySelector('.lens-toggle').click()");
    else {
      await evaluate("document.querySelector('.lens-toggle').focus()");
      await key("Enter", "Enter", 13);
    }
    try {
      await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensReady === 'true'"), "first 3D frame", 30000);
    } catch (error) {
      console.error("Activation diagnostic", await evaluate("({mode:document.querySelector('#through-the-lens')?.dataset,hidden:document.hidden,stats:document.querySelector('canvas')?.__lensStats,contexts:window.__lensContextQA,button:document.querySelector('.lens-toggle')?.textContent})"));
      throw error;
    }
  };

  const init = await send("Page.addScriptToEvaluateOnNewDocument", { source: `
    window.__lensContextQA = {created:0,lost:0};
    window.__lensCLS = 0;
    new PerformanceObserver(list => {
      for(const entry of list.getEntries()) if(!entry.hadRecentInput) window.__lensCLS += entry.value;
    }).observe({type:'layout-shift',buffered:true});
    const original = HTMLCanvasElement.prototype.getContext;
    const seen = new WeakSet();
    HTMLCanvasElement.prototype.getContext = function(type,...args) {
      const context = original.call(this,type,...args);
      if ((type === 'webgl2' || type === 'webgl') && context && !seen.has(context)) {
        seen.add(context);
        window.__lensContextQA.created++;
        this.addEventListener('webglcontextlost',()=>window.__lensContextQA.lost++);
      }
      return context;
    };
  ` });
  try {
    await send("Emulation.setDeviceMetricsOverride", { width:1440,height:1000,deviceScaleFactor:1,mobile:false });
    await send("Emulation.setEmulatedMedia", { features: [] });
    await navigate("/");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens')?.dataset.lensMode === 'desktop'"), "desktop eligibility");
    record("Lens: zero contexts before opt-in", await evaluate("window.__lensContextQA.created === 0 && !document.querySelector('#through-the-lens canvas')"));
    const scriptsBefore = await evaluate("performance.getEntriesByType('resource').filter(e=>e.name.includes('/_next/') && e.name.endsWith('.js')).map(e=>e.name)");
    const sectionHeight = await evaluate("document.querySelector('#through-the-lens').getBoundingClientRect().height");
    await evaluate("document.querySelector('#through-the-lens').scrollIntoView({block:'center',behavior:'instant'})");
    const start = Date.now();
    await activate();
    evidence.measurements.activationToReadyMs = Date.now() - start;
    await reveal();
    await pause(250);
    record("Lens: one live canvas and one context", await evaluate("document.querySelectorAll('#through-the-lens canvas').length === 1 && window.__lensContextQA.created === 1"));
    record("Lens: decorative canvas stays out of keyboard/AT navigation", await evaluate("document.querySelector('.lens-runtime').getAttribute('aria-hidden') === 'true' && document.querySelector('canvas').tabIndex === -1"));
    record("Lens: activation preserves section dimensions", Math.abs(await evaluate("document.querySelector('#through-the-lens').getBoundingClientRect().height") - sectionHeight) < 2);

    const resources = await evaluate("performance.getEntriesByType('resource').filter(e=>e.name.includes('/_next/') && e.name.endsWith('.js')).map(e=>({name:e.name,encodedBytes:e.encodedBodySize,transferBytes:e.transferSize}))");
    const runtimeScripts = resources.filter((entry) => !scriptsBefore.includes(entry.name));
    evidence.measurements.optionalRuntimeScripts = runtimeScripts.map((entry) => ({ path: new URL(entry.name).pathname, encodedBytes: entry.encodedBytes, transferBytes: entry.transferBytes }));
    const sceneRuntimeScripts = [];
    evidence.measurements.optionalRuntimeGzipBytes = 0;
    evidence.measurements.sceneEngineEncodedBytes = 0;
    evidence.measurements.sceneEngineGzipBytes = 0;
    for (const entry of runtimeScripts) {
      const bytes = await fs.readFile("out" + new URL(entry.name).pathname);
      evidence.measurements.optionalRuntimeGzipBytes += gzipSync(bytes).length;
      if (bytes.includes(Buffer.from("__lensStats")) || bytes.includes(Buffer.from("THREE.WebGLRenderer"))) {
        sceneRuntimeScripts.push(entry.name);
        evidence.measurements.sceneEngineEncodedBytes += bytes.length;
        evidence.measurements.sceneEngineGzipBytes += gzipSync(bytes).length;
      }
    }
    evidence.measurements.optionalRuntimeEncodedBytes = runtimeScripts.reduce((sum, entry) => sum + entry.encodedBytes, 0);
    record("Lens: runtime is lazy loaded after opt-in", runtimeScripts.length > 0);

    const baseline = await stats();
    const box = await evaluate("(() => {const r=document.querySelector('.lens-stage').getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height}})()");
    await send("Input.dispatchMouseEvent", {type:"mouseMoved",x:box.x+box.width*.82,y:box.y+box.height*.32});
    await waitFor(async () => Math.abs((await stats()).rotationY - baseline.rotationY) > .015, "subtle pointer response");
    const tilted = await stats();
    record("Lens: pointer tilt is bounded", Math.abs(tilted.rotationY + .34) < .09 && Math.abs(tilted.rotationX + .09) < .06);
    await screenshot("desktop-camera");

    await evaluate("document.querySelectorAll('.lens-chapters button')[1].focus()");
    await key("Enter", "Enter", 13);
    await waitFor(async () => Math.abs((await stats()).progress - .5) < .005, "focus chapter settles");
    record("Lens: focus chapter keyboard activation", await evaluate("document.querySelectorAll('.lens-chapters button')[1].getAttribute('aria-pressed') === 'true'"));
    await screenshot("desktop-focus");

    await evaluate("document.querySelector('#lens-progress').focus()");
    await key("End", "End", 35);
    await waitFor(() => evaluate("document.querySelector('#lens-progress').value === '100'"), "range keyboard End");
    await waitFor(async () => (await stats()).progress > .995, "story chapter settles");
    await pause(800);
    record("Lens: story exposes existing photography without blocking links", await evaluate("document.querySelector('.lens-photo-reveal').style.getPropertyValue('--photo-reveal') === '1' && !!document.querySelector('.lens-story-links a[href=\"/portfolio/where-we-begin/\"]') && !!document.querySelector('.lens-story-links a[href=\"/contact/\"]')"));
    await screenshot("desktop-story");
    await evaluate("document.querySelector('#lens-progress').focus()");
    await key("Home", "Home", 36);
    await waitFor(async () => (await stats()).progress < .005, "timeline reverses");
    record("Lens: progression is reversible with native keyboard control", await evaluate("document.querySelector('#lens-progress').value === '0'"));

    await pause(1400);
    const idleStart = await stats();
    await pause(700);
    const idleEnd = await stats();
    evidence.measurements.idleFramesOver700ms = idleEnd.frames - idleStart.frames;
    evidence.measurements.sceneCounters = idleEnd;
    record("Lens: demand rendering stops after settling", idleEnd.frames === idleStart.frames);

    await evaluate("window.scrollTo({top:0,behavior:'instant'})");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensActive === 'false'"), "offscreen pause");
    const offscreenStart = await stats();
    await pause(500);
    record("Lens: offscreen scene stops rendering", (await stats()).frames === offscreenStart.frames);
    await reveal();

    await evaluate("Object.defineProperty(document,'hidden',{configurable:true,value:true}); document.dispatchEvent(new Event('visibilitychange'))");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensActive === 'false'"), "hidden document pauses");
    await waitFor(async () => (await stats()).active === false, "hidden frameloop effect");
    await pause(100);
    const hiddenStart = await stats();
    await pause(500);
    record("Lens: hidden document stops rendering", (await stats()).frames === hiddenStart.frames);
    await evaluate("delete document.hidden; document.dispatchEvent(new Event('visibilitychange'))");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensActive === 'true'"), "visible document resumes");

    // A short actual browser trace, rather than an unsupported FPS assertion.
    const traceEvents = [];
    const onTrace = (event) => {
      const message = JSON.parse(event.data);
      if (message.method === "Tracing.dataCollected") traceEvents.push(...message.params.value);
    };
    // The harness owns onmessage; addEventListener coexists with it.
    const socketTrace = socket;
    if (socketTrace) socketTrace.addEventListener("message", onTrace);
    if (socketTrace) {
      let completed = false;
      const complete = (event) => { if (JSON.parse(event.data).method === "Tracing.tracingComplete") completed = true; };
      socketTrace.addEventListener("message", complete);
      await send("Tracing.start", { categories:"devtools.timeline,blink.user_timing", transferMode:"ReportEvents" });
      const metricsBefore = await send("Performance.getMetrics");
      const profileStart = performance.now();
      for (const index of [1,2,0]) {
        await evaluate(`document.querySelectorAll('.lens-chapters button')[${index}].click()`);
        await pause(450);
      }
      await send("Tracing.end");
      await waitFor(() => completed, "performance trace completion");
      socketTrace.removeEventListener("message", complete);
      socketTrace.removeEventListener("message", onTrace);
      const metricsAfter = await send("Performance.getMetrics");
      evidence.measurements.profileWallDurationMs = performance.now() - profileStart;
      const metric = (report,name) => report.metrics.find(item=>item.name===name)?.value ?? 0;
      evidence.measurements.profileTaskDurationMs = (metric(metricsAfter,"TaskDuration")-metric(metricsBefore,"TaskDuration"))*1000;
      evidence.measurements.profileScriptDurationMs = (metric(metricsAfter,"ScriptDuration")-metric(metricsBefore,"ScriptDuration"))*1000;
      evidence.measurements.traceEvents = traceEvents.length;
      await fs.writeFile(`docs/${evidencePhase}-performance-trace.json`, JSON.stringify({traceEvents}));
    }
    console.log("PASS: Lens motion, reversible progression, rendering pause and trace capture.");
    evidence.measurements.observedLayoutShift = await evaluate("window.__lensCLS");

    await send("Emulation.setEmulatedMedia", {features:[{name:"prefers-reduced-motion",value:"reduce"}]});
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensMode === 'reduced' && !document.querySelector('canvas')"), "live reduced-motion preference");
    await pause(150);
    record("Lens: preference change immediately restores a static composition", await evaluate("!document.querySelector('.lens-controls') && !!document.querySelector('.lens-story-links a')"));
    await send("Emulation.setEmulatedMedia", {features:[]});
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensReady === 'true'"), "previously opted-in scene resumes after preference change");
    record("Lens: preference restoration creates one visible scene", await evaluate("document.querySelectorAll('#through-the-lens canvas').length === 1"));
    await reveal();

    await evaluate("document.querySelector('#through-the-lens canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext()");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensMode === 'unavailable' && !document.querySelector('#through-the-lens canvas')"), "context loss restores poster");
    record("Lens: context loss leaves a complete static fallback", await evaluate("document.querySelector('.lens-still img').naturalWidth > 0 && !!document.querySelector('.lens-story-links a')"));

    // Route changes are real client navigations; wait for R3F's deferred root disposal.
    await navigate("/");
    await waitFor(() => evaluate("!!document.querySelector('.lens-toggle')"), "fresh scene");
    for (let index=0;index<3;index++) {
      await evaluate("document.querySelector('#through-the-lens').scrollIntoView({block:'center',behavior:'instant'})");
      await activate(true);
      record("Lens: one canvas on route mount " + index, await evaluate("document.querySelectorAll('#through-the-lens canvas').length === 1"));
      await evaluate("document.querySelector('.lens-story-links a[href=\"/contact/\"]').click()");
      await waitFor(() => evaluate("location.pathname === '/contact/' && !!document.querySelector('form')"), "scene enquiry link");
      await waitFor(() => evaluate("window.__lensContextQA.lost >= window.__lensContextQA.created"), "context disposal on route leave");
      record("Lens: context released after route change " + index, await evaluate("!document.querySelector('canvas')"));
      await evaluate("document.querySelector('.wordmark').click()");
      await waitFor(() => evaluate("location.pathname === '/' && !!document.querySelector('.lens-toggle')"), "return home");
      record("Lens: return home does not auto-mount a duplicate context " + index, await evaluate("!document.querySelector('#through-the-lens canvas')"));
    }
    record("Lens: existing hero links remain usable", await evaluate("!!document.querySelector('.home-hero a[href=\"/portfolio/\"]') && !!document.querySelector('.header-cta[href=\"/contact/\"]')"));

    await send("Emulation.setDeviceMetricsOverride", {width:900,height:1000,deviceScaleFactor:1,mobile:false});
    await navigate("/");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensMode === 'tablet'"), "tablet policy");
    await evaluate("document.querySelector('#through-the-lens').scrollIntoView({block:'center',behavior:'instant'})");
    await activate();
    await pause(200);
    record("Lens: tablet uses simplified quality", (await stats()).quality === "tablet");
    await screenshot("tablet-optical-study");

    await send("Emulation.setDeviceMetricsOverride", {width:390,height:844,deviceScaleFactor:1,mobile:false});
    await navigate("/");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensMode === 'mobile'"), "mobile fallback");
    record("Lens: mobile has no canvas or activation control", await evaluate("!document.querySelector('#through-the-lens canvas') && !document.querySelector('.lens-toggle') && document.querySelector('.lens-still img').naturalWidth > 0"));
    const mobileScripts = await evaluate("performance.getEntriesByType('resource').map(e=>e.name)");
    record("Lens: mobile does not fetch optional scene engine chunks", sceneRuntimeScripts.length > 0 && sceneRuntimeScripts.every((name) => !mobileScripts.includes(name)));
    await screenshot("mobile-still");

    await send("Emulation.setDeviceMetricsOverride", {width:1440,height:1000,deviceScaleFactor:1,mobile:false});
    await send("Emulation.setEmulatedMedia", {features:[{name:"prefers-reduced-motion",value:"reduce"}]});
    await navigate("/");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensMode === 'reduced'"), "reduced motion fallback");
    record("Lens: reduced motion stays static with normal navigation", await evaluate("!document.querySelector('canvas') && !document.querySelector('.lens-controls') && getComputedStyle(document.documentElement).scrollBehavior === 'auto'"));
    await screenshot("desktop-reduced-motion");
    await send("Emulation.setEmulatedMedia", {features:[]});

    for (const [name, script, expected] of [
      ["no-webgl", "Object.defineProperty(window,'WebGL2RenderingContext',{configurable:true,value:undefined})", "unavailable"],
      ["data-saver", "Object.defineProperty(navigator,'connection',{configurable:true,value:{saveData:true,addEventListener(){},removeEventListener(){}}})", "constrained"],
      ["low-memory", "Object.defineProperty(navigator,'deviceMemory',{configurable:true,value:2})", "constrained"],
    ]) {
      const injection = await send("Page.addScriptToEvaluateOnNewDocument", {source:script});
      await navigate("/");
      await waitFor(() => evaluate(`document.querySelector('#through-the-lens').dataset.lensMode === '${expected}'`), name + " fallback");
      record("Lens: " + name + " never creates a context", await evaluate("window.__lensContextQA.created === 0 && !document.querySelector('canvas') && !!document.querySelector('.lens-story-links a[href=\"/contact/\"]')"));
      if (name === "no-webgl") await screenshot("desktop-no-webgl");
      await send("Page.removeScriptToEvaluateOnNewDocument", {identifier:injection.identifier});
    }
    const denied = await send("Page.addScriptToEvaluateOnNewDocument", {source:`
      const originalContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(type,...args) {
        return type === 'webgl2' || type === 'webgl' ? null : originalContext.call(this,type,...args);
      };
    `});
    await navigate("/");
    await waitFor(() => evaluate("!!document.querySelector('.lens-toggle')"), "renderer-denied eligibility");
    await evaluate("document.querySelector('.lens-toggle').click()");
    await waitFor(() => evaluate("document.querySelector('#through-the-lens').dataset.lensMode === 'unavailable' && !document.querySelector('canvas')"), "renderer creation failure fallback");
    record("Lens: denied WebGL context is caught without a blank canvas", await evaluate("document.querySelector('.lens-still img').naturalWidth > 0 && !!document.querySelector('.lens-story-links a[href=\"/contact/\"]')"));
    await send("Page.removeScriptToEvaluateOnNewDocument", {identifier:denied.identifier});
    evidence.status = "passed";
    await fs.writeFile(`docs/${evidencePhase}-lens-results.json`, JSON.stringify(evidence,null,2));
    console.log("PASS: Lens WebGL, keyboard timeline, fallbacks, pause/resume, context loss and repeated route lifecycle.");
  } finally {
    await send("Page.removeScriptToEvaluateOnNewDocument", {identifier:init.identifier});
    await send("Emulation.setEmulatedMedia", {features:[]});
    await fs.writeFile(`docs/${evidencePhase}-lens-results.json`,JSON.stringify(evidence,null,2));
  }
}
