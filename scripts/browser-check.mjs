import { verifyResponsiveHero } from "./responsive-hero-check.mjs";
import { verifyPhotoContrast } from "./photo-contrast-check.mjs";
import { verifyPerformance } from "./performance-browser-check.mjs";
import { verifyAccessibility } from "./accessibility-browser-check.mjs";
import { verifyQuality } from "./quality-browser-check.mjs";
import assert from "node:assert/strict";
import { verifyHomeLinks } from "./homepage-browser-check.mjs";
import { verifyInternalPage } from "./internal-page-browser-check.mjs";
import { verifyNavigation } from "./navigation-browser-check.mjs";
import { verifyLens } from "./lens-browser-check.mjs";
import fs from "node:fs/promises";
import { createServer } from "node:net";
import { spawn } from "node:child_process";
import { resolve } from "node:path";

const lensOnly = process.argv.includes("--lens-only");
const reportPath = lensOnly ? "docs/phase5c-lens-browser-results.json" : "docs/phase5c-browser-results.json";
const results = [];
const checks = [];
const runtimeErrors = [];
const hydrationErrors = [];
const browserWarnings = [];
const failedResponses = [];
const outgoing = [];
const links = new Set();
const screenshotRoot = "docs/screenshots/phase5c/after";
let server;
let browser;
let socket;
let send;
let browserLog = "";
let serverLog = "";
let phase = "pages";
let base;

const pause = (ms) => new Promise((done) => setTimeout(done, ms));
async function freePort() {
  const listener = createServer();
  await new Promise((done, reject) => { listener.once("error", reject); listener.listen(0, "127.0.0.1", done); });
  const port = listener.address().port;
  await new Promise((done) => listener.close(done));
  return port;
}
async function waitFor(test, message, timeout = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeout) {
    try { if (await test()) return; } catch { /* A document context may change during navigation. */ }
    await pause(75);
  }
  throw new Error("Timed out: " + message);
}
function launch(command, args, options = {}) {
  const process = spawn(command, args, { windowsHide: true, stdio: ["ignore", "pipe", "pipe"], ...options });
  process.on("error", (error) => { browserLog += error.message; });
  return process;
}
function record(name, condition) {
  assert.ok(condition, name);
  checks.push(name);
}
async function chromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  ].filter(Boolean);
  for (const candidate of candidates) {
    try { await fs.access(candidate); return candidate; } catch { /* Try the next installed browser. */ }
  }
  throw new Error("No installed Chrome/Edge found. Set CHROME_PATH; this script never installs a browser.");
}

try {
  await fs.access("out/index.html");
  await fs.mkdir(screenshotRoot, { recursive: true });
  const previewPort = await freePort();
  const debugPort = await freePort();
  base = "http://127.0.0.1:" + previewPort;
  server = launch(process.execPath, ["scripts/preview.mjs"], { env: { ...process.env, PORT: String(previewPort) } });
  server.stdout.on("data", (chunk) => { serverLog += chunk; });
  server.stderr.on("data", (chunk) => { serverLog += chunk; });
  await waitFor(async () => (await fetch(base, { signal: AbortSignal.timeout(1500) })).ok, "static preview: " + serverLog);
  const profile = resolve(".browser-profile", "phase2b-" + Date.now());
  browser = launch(await chromeExecutable(), [
    "--headless=new", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-extensions", "--no-first-run",
    "--no-default-browser-check", "--disable-background-networking",
    "--remote-debugging-address=127.0.0.1", "--remote-debugging-port=" + debugPort,
    "--user-data-dir=" + profile, "about:blank",
  ]);
  browser.stdout.on("data", (chunk) => { browserLog += chunk; });
  browser.stderr.on("data", (chunk) => { browserLog += chunk; });
  const debugBase = "http://127.0.0.1:" + debugPort;
  await waitFor(async () => (await fetch(debugBase + "/json/version", { signal: AbortSignal.timeout(1500) })).ok, "headless browser");
  const tabs = await (await fetch(debugBase + "/json")).json();
  const tab = tabs.find((item) => item.type === "page");
  socket = new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((done, reject) => { socket.addEventListener("open", done, { once: true }); socket.addEventListener("error", reject, { once: true }); });
  let id = 0;
  const pending = new Map();
  socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const request = pending.get(message.id);
      if (!request) return;
      clearTimeout(request.timer);
      pending.delete(message.id);
      if (message.error) request.reject(new Error(JSON.stringify(message.error)));
      else request.resolve(message.result);
    }
    if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
      const text = message.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" ");
      if (/hydration|did not match|server rendered/i.test(text)) hydrationErrors.push(text);
    }
    if (message.method === "Log.entryAdded" && ["warning", "error"].includes(message.params.entry.level)) browserWarnings.push({level:message.params.entry.level,text:message.params.entry.text.slice(0,500)});
    if (message.method === "Runtime.exceptionThrown") {
      runtimeErrors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
    }
    if (message.method === "Network.responseReceived" && message.params.response.status >= 400) {
      failedResponses.push({ url: message.params.response.url, status: message.params.response.status });
    }
    if (message.method === "Network.requestWillBeSent") {
      const request = message.params.request;
      if (/^https?:/.test(request.url)) outgoing.push({ phase, url: request.url, method: request.method });
    }
  };
  send = (method, params = {}) => new Promise((done, reject) => {
    const messageId = ++id;
    const timer = setTimeout(() => { pending.delete(messageId); reject(new Error("CDP timeout: " + method)); }, 15000);
    pending.set(messageId, { resolve: done, reject, timer });
    socket.send(JSON.stringify({ id: messageId, method, params }));
  });
  async function evaluate(expression) {
    const response = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (response.exceptionDetails) throw new Error(JSON.stringify(response.exceptionDetails));
    return response.result.value;
  }
  async function navigate(path) {
    const previousOrigin = await evaluate("performance.timeOrigin");
    const response = await send("Page.navigate", { url: base + path });
    assert.ok(!response.errorText, "Browser navigation succeeds: " + path);
    const pathname = new URL(path, base).pathname;
    await waitFor(() => evaluate(`performance.timeOrigin !== ${previousOrigin} && location.pathname === ${JSON.stringify(pathname)} && document.readyState === 'complete' && !!document.querySelector('h1')`), "document ready: " + path);
    if (pathname === "/contact/") await waitFor(() => evaluate("!!document.querySelector('form')"), "contact hydration");
  }
  async function key(key, code, keyCode) {
    await send("Input.dispatchKeyEvent", { type: "keyDown", key, code, windowsVirtualKeyCode: keyCode, text: key === "Enter" ? "\r" : key === " " ? " " : undefined });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key, code, windowsVirtualKeyCode: keyCode });
  }
  async function screenshot(name, width) {
    await evaluate("window.scrollTo({top:0,behavior:'instant'}); document.activeElement?.blur()");
    const height = await evaluate("document.documentElement.scrollHeight");
    const capture = await send("Page.captureScreenshot", {
      format: "png", captureBeyondViewport: true,
      clip: { x: 0, y: 0, width, height, scale: 1 },
    });
    await fs.writeFile(screenshotRoot + "/" + name + ".png", Buffer.from(capture.data, "base64"));
  }
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Network.enable");
  await send("Performance.enable");

  if (process.argv.includes("--performance-only")) {
    await verifyPerformance({send,evaluate,navigate,waitFor,record,socket});
  } else {
  const xml = await (await fetch(base + "/sitemap.xml")).text();
  const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
  record("Sitemap includes all eight public routes", routes.length === 8 &&
    ["/", "/portfolio/", "/films/", "/services/", "/about/", "/contact/"].every((path) => routes.includes(path)));
  record("Unknown project returns HTTP 404", (await fetch(base + "/portfolio/not-a-project/")).status === 404);
  record("Static preview never accepts form POSTs", (await fetch(base + "/contact/", { method: "POST" })).status === 405);
  record("Demo robots disallows indexing", (await (await fetch(base + "/robots.txt")).text()).includes("Disallow: /"));

  if (!lensOnly) {
    await navigate("/");
    const sources = [
      ["Previous / Phase 3C", await fs.readFile("docs/brand/phase3c-emblem.svg", "utf8")],
      ["Polished / full", await (await fetch(base + "/brand/kamadhenu-emblem.svg")).text()],
      ["Simplified / small", await (await fetch(base + "/brand/kamadhenu-emblem-small.svg")).text()],
    ];
    for (const [label, source] of sources) {
      record(label + " is transparent vector", source.includes('viewBox="0 0 256 256"') &&
        !/<image|<rect|data:image|<script|<foreignObject/i.test(source));
    }
    record("Favicon uses small variant", (await (await fetch(base + "/icon.svg")).text()) === sources[2][1]);
    await send("Emulation.setDeviceMetricsOverride", {width: 800, height: 1100, deviceScaleFactor: 1, mobile: false});
    const comparison = '<main style="padding:32px;background:#0c0b0e">' + sources.map(([label, source]) =>
      '<section style="margin-bottom:32px"><h2 style="font:18px Arial;margin-bottom:16px">'+label+'</h2><div style="display:flex;gap:32px;align-items:center">' +
      [32,48,96,256].map(size => '<figure style="margin:0">' + source.replace('<svg ', '<svg width="'+size+'" height="'+size+'" role="img" aria-label="'+label+' at '+size+' pixels" ') +
      '<figcaption style="margin-top:12px;font:14px Arial">'+size+'px</figcaption></figure>').join('') + '</div></section>').join('') + '</main>';
    await evaluate("document.body.innerHTML = " + JSON.stringify(comparison));
    await screenshot("emblem-comparison-dark", 800);
    await evaluate("document.querySelector('main').style.background='#35151d'");
    await screenshot("emblem-comparison-burgundy", 800);
  for (const [viewport, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844], ["narrow", 320, 740], ["compact", 360, 800], ["tablet", 768, 1024], ["laptop", 1024, 900], ["wide", 1920, 1080]]) {
    // CSS viewport emulation, not device emulation: this keeps measured width exact.
    await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: false });
    for (const route of routes) {
      await navigate(route);
      await evaluate("document.querySelectorAll('img').forEach(image => image.loading = 'eager')");
      await evaluate("Promise.all(Array.from(document.images).map(image => image.decode().catch(() => {})))");
      const state = await evaluate(`({
        width: innerWidth,
        overflow: document.documentElement.scrollWidth > innerWidth,
        overflowElements: [...document.querySelectorAll("main *")].filter(node => node.getBoundingClientRect().right > innerWidth + 1).slice(0,12).map(node => ({tag:node.tagName,class:node.className,right:node.getBoundingClientRect().right})),
        brokenImages: Array.from(document.images).filter(image => !image.naturalWidth).map(image => image.src),
        undescribedImages: Array.from(document.images).filter(image => !image.hasAttribute('alt')).length,
        missingAnchors: Array.from(document.querySelectorAll('a[href^="#"]')).filter(a => a.hash && !document.getElementById(a.hash.slice(1))).map(a => a.hash),
        missingLabels: Array.from(document.querySelectorAll('input,select,textarea')).filter(input => !input.labels?.length).map(input => input.id),
        brokenAriaReferences: Array.from(document.querySelectorAll('[aria-describedby],[aria-labelledby]')).flatMap(element => [element.getAttribute('aria-describedby'), element.getAttribute('aria-labelledby')].filter(Boolean).flatMap(value => value.split(' '))).filter(id => !document.getElementById(id)),
        h1Count: document.querySelectorAll('h1').length,
        title: document.title,
        description: document.querySelector('meta[name="description"]')?.content,
        socialTitle: document.querySelector('meta[property="og:title"]')?.content,
        noindex: document.querySelector('meta[name="robots"]')?.content,
        internalLinks: Array.from(document.querySelectorAll('a[href^="/"]')).map(a => a.getAttribute('href')),
        videoCount: document.querySelectorAll('video').length
      })`);
      assert.equal(state.width, width, "Exact CSS viewport");
      assert.equal(state.overflow, false, route + " has no horizontal overflow at " + width + JSON.stringify(state.overflowElements));
      assert.deepEqual(state.brokenImages, [], "All images load");
      assert.equal(state.undescribedImages, 0, "All images have alt attributes");
      assert.deepEqual(state.missingAnchors, [], "All anchor destinations exist");
      assert.deepEqual(state.missingLabels, [], "All form fields have labels");
      assert.deepEqual(state.brokenAriaReferences, [], "ARIA references resolve");
      assert.equal(state.h1Count, 1, "One h1 per page");
      assert.ok(state.description && state.socialTitle && state.noindex.includes("noindex"), "SEO metadata is present and demo remains noindex");
      record(viewport + ": " + route + " responsive vector lockups", await evaluate(`(() => {
        const images = [...document.querySelectorAll('.site-header > .wordmark .brand-mark, .footer-brand .brand-mark')];
        return images.length === 2 && images.every(image => {
          const box = image.getBoundingClientRect();
          return image.complete && image.naturalWidth > 0 && image.getAttribute('alt') === '' &&
            box.width >= 48 && box.right <= innerWidth && Math.abs(box.width / box.height - 1) < .01;
        }) && document.querySelectorAll('.site-header > .wordmark .brand-wordmark, .footer-brand .brand-wordmark').length === 2 &&
          document.querySelector('.wordmark .brand-mark').getAttribute('src').endsWith('kamadhenu-emblem-small.svg') &&
          document.querySelector('.footer-brand .brand-mark').getAttribute('src').endsWith('kamadhenu-emblem.svg') &&
          document.querySelector('.wordmark').getAttribute('aria-label').includes('Kamadhenu') &&
          getComputedStyle(document.body).backgroundColor === 'rgb(12, 11, 14)' &&
          document.querySelector('link[rel="icon"]')?.getAttribute('href').includes('icon.svg');
      })()`));
      state.internalLinks.forEach((href) => links.add(href));
      delete state.internalLinks;
      await verifyInternalPage({route,viewport,width,evaluate,record});
      if (viewport === "desktop" || viewport === "mobile") {
        await screenshot(viewport + (route === "/" ? "-home" : route.replaceAll("/", "-").replace(/-$/, "")), width);
        if (route === "/") {
          const headerBottom = await evaluate("Math.ceil(document.querySelector('.site-header').getBoundingClientRect().bottom + 16)");
          const capture = await send("Page.captureScreenshot", {format: "png", captureBeyondViewport: false,
            clip: {x: 0, y: 0, width, height: headerBottom, scale: 1}});
          await fs.writeFile(screenshotRoot + "/" + viewport + "-navbar.png", Buffer.from(capture.data, "base64"));
        }

      }
      if (route === "/") {
        record(viewport + ": pre-wedding leads with real story and enquiry links", await evaluate("!!document.querySelector('.featured-story a[href=\"/portfolio/where-we-begin/\"]') && !!document.querySelector('.featured-story a[href*=\"shoot=pre-wedding\"]')"));
        record(viewport + ": film disclosure clears CTA", await evaluate("document.querySelector('.film-status').getBoundingClientRect().bottom <= document.querySelector('.film-caption').getBoundingClientRect().top"));
        if (width <= 700) record(viewport + ": cinematic poster fills mobile width", await evaluate("Math.abs(document.querySelector('.film-frame').getBoundingClientRect().width - document.documentElement.clientWidth) < 2"));
        if (["desktop", "tablet", "mobile"].includes(viewport)) {
          await evaluate("window.scrollTo({top:0,behavior:'instant'})");
          const firstFold = await send("Page.captureScreenshot", {format:"png", captureBeyondViewport:false});
          await fs.writeFile(screenshotRoot + "/" + viewport + "-first-fold.png", Buffer.from(firstFold.data, "base64"));
          for (const [name, selector] of [["hero", ".home-hero"], ["pre-wedding", "#work"], ["cinematic-films", "#films"], ["lens-section", "#through-the-lens"], ["footer", ".site-footer"]]) {
            await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({behavior:'instant',block:'start'})`);
            await pause(750);
            if (name === "pre-wedding") record(viewport + ": visible one-shot photographic reveal", await evaluate("document.querySelector('.featured-story').classList.contains('reveal-enter') && getComputedStyle(document.querySelector('.featured-story')).opacity === '1'"));
            const clip = await evaluate(`(() => {const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.x+scrollX,y:r.y+scrollY,width:r.width,height:r.height,scale:1}})()`);
            const shot = await send("Page.captureScreenshot", {format:"png",captureBeyondViewport:true,clip});
            await fs.writeFile(screenshotRoot + "/" + viewport + "-" + name + ".png",Buffer.from(shot.data,"base64"));
          }
          await evaluate("window.scrollTo({top:0,behavior:'instant'})");
        }
      }
      results.push({ viewport, route, ...state });
    }
    if (["desktop", "tablet", "mobile"].includes(viewport)) await verifyHomeLinks({viewport,evaluate,navigate,key,waitFor,record});
    await navigate("/portfolio/");
    await waitFor(() => evaluate("document.querySelectorAll('.filter-options button').length === 3"), "three populated filters");
    const categories = await evaluate("Array.from(document.querySelectorAll('[data-category]')).map(button => ({id:button.dataset.category,label:button.firstChild.textContent.trim()}))");
    record(viewport + ": required category labels", JSON.stringify(categories.map((item) => item.label)) === JSON.stringify([
      "Pre-Wedding", "Weddings",
    ]));
    for (const category of categories) {
      await evaluate(`document.querySelector('[data-category="${category.id}"]').focus()`);
      await key(" ", "Space", 32);
      await waitFor(() => evaluate(`document.querySelector('[data-category="${category.id}"]').getAttribute('aria-pressed') === 'true'`), "keyboard filter " + category.id);
      const project = category.id === "pre-wedding" ? "where-we-begin" : "a-quiet-promise";
      record(viewport + ": keyboard filter " + category.id, await evaluate(
        `document.querySelectorAll('.project-preview').length === 1 &&
           document.querySelector('.project-image-link').getAttribute('href') === '/portfolio/${project}/' &&
           document.querySelector('.portfolio-result-count').textContent.includes('1 demo concept')`));
    }
    await evaluate("document.querySelector('.filter-options button').focus()");
    await key("Enter", "Enter", 13);
    await waitFor(() => evaluate("document.querySelectorAll('.project-preview').length === 2"), "All restores collection");
    await key("Tab", "Tab", 9);
    record(viewport + ": filter Tab order", await evaluate("document.activeElement.dataset.category === 'pre-wedding'"));

    await verifyNavigation({viewport,width,height,send,evaluate,navigate,waitFor,key,record,screenshotRoot});
    await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    record(viewport + ": reduced motion", await evaluate("getComputedStyle(document.documentElement).scrollBehavior === 'auto'"));
    record(viewport + ": reduced-motion reveals are static", await evaluate("[...document.querySelectorAll('.reveal')].every(node => getComputedStyle(node).animationName === 'none')"));
    await send("Emulation.setEmulatedMedia", { features: [] });
    console.log("PASS: " + viewport + " routes, filters, navigation and reduced motion.");
  }

  await navigate("/portfolio/");
  await evaluate("document.querySelector('.project-image-link').focus()");
  await key("Enter", "Enter", 13);
  await waitFor(() => evaluate("location.pathname === '/portfolio/where-we-begin/' && document.querySelector('h1')?.textContent === 'Where we begin' && !!document.querySelector('.related-grid .project-image-link')"), "keyboard project navigation");
  record("Project keyboard navigation", true);
  await evaluate("document.querySelector('.related-grid .project-image-link').focus()");
  await key("Enter", "Enter", 13);
  await waitFor(() => evaluate("location.pathname === '/portfolio/a-quiet-promise/' && document.querySelector('h1')?.textContent === 'A quiet promise'"), "related project keyboard navigation");
  record("Related project keyboard navigation", true);
  await evaluate("document.querySelector('.project-booking a').focus()");
  await key("Enter", "Enter", 13);
  await waitFor(() => evaluate("location.pathname === '/contact/' && document.querySelector('#shootType')?.value === 'weddings'"), "project booking");
  record("Project booking carries the correct shoot type", true);

  for (const width of [1440, 390]) {
    await send("Emulation.setDeviceMetricsOverride", { width, height: 1000, deviceScaleFactor: 1, mobile: false });
    await navigate("/services/");
    await evaluate("document.querySelector('#cinematic .text-link').click()");
    await waitFor(() => evaluate("location.pathname === '/contact/' && document.querySelector('#shootType')?.value === 'cinematic'"), "contextual enquiry");
    record(width + ": service CTA prefills shoot type", true);
    await navigate("/services/");
    await evaluate("document.querySelector('#newborn summary').focus()");
    await key("Enter", "Enter", 13);
    record(width + ": keyboard expands an individual service", await evaluate("document.querySelector('details#newborn').open"));
    await key("Tab", "Tab", 9);
    record(width + ": open service reaches its enquiry link next", await evaluate("document.activeElement === document.querySelector('#newborn a')"));
    await key("Enter", "Enter", 13);
    await waitFor(() => evaluate("location.pathname === '/contact/' && document.querySelector('#shootType')?.value === 'newborn'"), "directory enquiry");
    record(width + ": directory CTA prefills shoot type", true);
    await navigate("/contact/?shoot=unknown");
    record(width + ": unknown query category ignored", await evaluate("document.querySelector('#shootType').value === ''"));
    await navigate("/contact/");
    phase = "enquiry";
    await evaluate("document.querySelector('button[type=submit]').focus()");
    await key("Enter", "Enter", 13);
    await waitFor(() => evaluate("document.querySelectorAll('[aria-invalid=true]').length === 5"), "empty form validation");
    await waitFor(() => evaluate("document.activeElement.classList.contains('error-summary')"), "error summary focus");
    record(width + ": error summary receives focus", await evaluate("document.activeElement.classList.contains('error-summary')"));
    await key("Tab", "Tab", 9);
    await key("Enter", "Enter", 13);
    record(width + ": summary link moves focus to the associated invalid input", await evaluate(
      "document.activeElement.id === 'name' && document.activeElement.getAttribute('aria-describedby') === 'name-error'"));
    record(width + ": no unconfigured handoff", await evaluate("!document.querySelector('a[href*=\"wa.me\"]') && document.body.textContent.includes('Studio contact configuration needed')"));

    async function fill(id, value) {
      await evaluate(`(() => {
        const field = document.getElementById(${JSON.stringify(id)});
        const prototype = field.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : field.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
        Object.getOwnPropertyDescriptor(prototype,'value').set.call(field,${JSON.stringify(value)});
        field.dispatchEvent(new Event(field.tagName === 'SELECT' ? 'change' : 'input',{bubbles:true}));
      })()`);
    }
    await fill("name", "Demo & Test");
    await fill("phone", "invalid");
    await fill("shootType", "pre-wedding");
    await fill("date", "2000-01-01");
    await fill("location", "Demo City & Coast");
    const description = "தமிழ் <script>window.demoInjected=true</script> & ? #\nSecond line";
    await fill("description", description);
    await evaluate("document.querySelector('button[type=submit]').click()");
    await waitFor(() => evaluate("!!document.querySelector('#phone-error') && !!document.querySelector('#date-error')"), "phone and past date errors");
    record(width + ": invalid phone and past date prevent preview", await evaluate("!document.querySelector('#enquiry-draft')"));
    await fill("phone", "+1 (202) 555-0123");
    await fill("date", "2099-12-31");
    await evaluate("document.querySelector('button[type=submit]').click()");
    await waitFor(() => evaluate("!!document.querySelector('#enquiry-draft')"), "draft review");
    record(width + ": correct, safely rendered draft", await evaluate(`document.querySelector('#enquiry-draft').textContent.includes(${JSON.stringify(description)}) && !window.demoInjected && !document.querySelector('#enquiry-draft script')`));
    await waitFor(() => evaluate("document.activeElement.id === 'draft-title'"), "draft heading focus");
    record(width + ": draft heading receives focus", await evaluate("document.activeElement.id === 'draft-title'"));
    record(width + ": no handoff without studio number", await evaluate("!document.querySelector('a[href*=\"wa.me\"]')"));
    record(width + ": no application storage", await evaluate("localStorage.length === 0 && sessionStorage.length === 0"));
    if (width === 390) await screenshot("mobile-contact-review", width);
    await fill("location", "Edited demo location");
    await waitFor(() => evaluate("!document.querySelector('#enquiry-draft')"), "stale draft removed");
    record(width + ": edits invalidate draft", true);
    phase = "pages";
  }

  }
  if (process.argv.includes("--responsive")) await verifyResponsiveHero({send,evaluate,navigate,waitFor,record});
  if (process.argv.includes("--photo-contrast")) await verifyPhotoContrast({send,evaluate,navigate,record});
  if (process.argv.includes("--performance")) await verifyPerformance({send,evaluate,navigate,waitFor,record,socket});
  if (process.argv.includes("--accessibility")) await verifyAccessibility({send,evaluate,navigate,waitFor,record});
  if (process.argv.includes("--quality")) await verifyQuality({send,evaluate,navigate,waitFor,record,key});
  await verifyLens({ send, evaluate, navigate, waitFor, key, record, socket, evidencePhase: "phase5c" });
  await navigate("/portfolio/not-a-project/");
  record("Missing project renders useful custom 404", await evaluate("document.querySelector('h1').textContent.includes('not found') && !!document.querySelector('main a[href=\"/portfolio/\"]')"));
  for (const href of links) {
    const response = await fetch(new URL(href, base), { signal: AbortSignal.timeout(3000) });
    assert.equal(response.status, 200, "Internal link resolves: " + href);
  }
  record("All discovered internal links resolve", true);
  record("No uncaught JavaScript exceptions", runtimeErrors.length === 0);
  record("No hydration errors", hydrationErrors.length === 0);
  record("No unexpected missing assets or requests", failedResponses.every((response) => new URL(response.url).pathname === "/portfolio/not-a-project/"));
  record("No third-party page requests", outgoing.every((request) => new URL(request.url).origin === base));
  record("Enquiry never submits or leaks fixture data in a request", outgoing.filter((request) => request.phase === "enquiry").every((request) =>
    ["GET", "HEAD"].includes(request.method) && !/Demo|555|2099|description|location=/i.test(request.url)));
  await fs.writeFile(reportPath, JSON.stringify({
    status: "passed", checks, results, runtimeErrors, hydrationErrors, failedResponses, browserWarnings,
    internalLinksChecked: [...links], externalPageRequests: 0,
    note: "Synthetic enquiry fixtures only. No WhatsApp page opened or message sent.",
  }, null, 2));
  console.log("PASS: " + results.length + " page/viewport checks; " + checks.length + " interaction and static checks; " + links.size + " internal links.");
  }
} catch (error) {
  await fs.writeFile(reportPath, JSON.stringify({
    status: "failed", error: error.message, results, checks, runtimeErrors, failedResponses,
    enquiryRequests: outgoing.filter(request => request.phase === "enquiry"),
  }, null, 2));
  console.error(error);
  if (browserLog) console.error(browserLog.slice(-1500));
  if (serverLog) console.error(serverLog.slice(-500));
  process.exitCode = 1;
} finally {
  if (send && socket?.readyState === WebSocket.OPEN) {
    await send("Browser.close").catch(() => {});
    socket.close();
  }
  browser?.kill();
  server?.kill();
}
