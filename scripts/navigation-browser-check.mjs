import fs from "node:fs/promises";

const destinations = [
  ["Our Work", "/portfolio/"],
  ["Pre-Wedding", "/portfolio/where-we-begin/"],
  ["Films", "/films/"],
  ["Services", "/services/"],
  ["The Studio", "/about/"],
  ["Book a Shoot", "/contact/"],
];

export async function verifyNavigation({viewport,width,height,send,evaluate,navigate,waitFor,key,record,screenshotRoot}) {
  const mobile = width < 1100;
  const toggle = ".site-header > .menu-toggle";
  const open = "document.querySelector('.mobile-menu').open";
  const closeFocus = "document.activeElement === document.querySelector('.mobile-menu button')";
  async function keyboardActivate(selector) {
    await evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`);
    await key("Enter", "Enter", 13);
  }
  async function showMenu() {
    await keyboardActivate(toggle);
    await waitFor(() => evaluate(open), "mobile menu opens");
  }
  async function onRoute(path) {
    await waitFor(() => evaluate(`location.pathname === '${path}' && !${open}`), `navigation reaches ${path}`);
  }
  async function reachable(selector) {
    return evaluate(`(() => {
      const node = document.querySelector(${JSON.stringify(selector)});
      node.scrollIntoView({block:"center",behavior:"instant"});
      const {x,y,width,height} = node.getBoundingClientRect();
      return width > 0 && height > 0 && node.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    })()`);
  }

  record(`${viewport}: navigation breakpoint`, await evaluate(`(getComputedStyle(document.querySelector('${toggle}')).display !== 'none') === ${mobile}`));
  if (mobile) {
    record(`${viewport}: inline booking and portfolio filters are reachable`,
      await reachable(".site-header .header-cta") && await reachable(".filter-options button:last-child"));
    await showMenu();
    record(`${viewport}: modal focus and scroll lock`, await evaluate(`${closeFocus} &&
      getComputedStyle(document.body).overflow === 'hidden' &&
      getComputedStyle(document.documentElement).overflow === 'hidden'`));
    await evaluate("document.querySelector('.site-footer a').focus()");
    record(`${viewport}: modal keeps focus out of background`, await evaluate(closeFocus));
    await key("Tab", "Tab", 9);
    record(`${viewport}: Tab moves from Close to Our Work`, await evaluate(
      "document.activeElement === document.querySelector('#mobile-navigation a')"));
    await key("Escape", "Escape", 27);
    record(`${viewport}: Escape closes and returns focus`, await evaluate(`!${open} && document.activeElement === document.querySelector('${toggle}')`));
    await showMenu();
    await key("Enter", "Enter", 13);
    record(`${viewport}: keyboard Close restores focus and unlocks scroll`, await evaluate(
      `!${open} && document.activeElement === document.querySelector('${toggle}') && getComputedStyle(document.body).overflow !== 'hidden'`));
    await navigate("/contact/");
    record(`${viewport}: contact removes inline booking and clears form and footer`,
      await evaluate("getComputedStyle(document.querySelector('.header-cta')).display === 'none'") &&
        await reachable("form input") && await reachable(".footer-bottom a:last-child"));
  }

  if (viewport === "desktop" || viewport === "mobile") {
    const navigation = mobile ? "#mobile-navigation" : ".desktop-nav";
    const link = (path) => (mobile || path !== "/contact/")
      ? `${navigation} a[href="${path}"]` : ".header-cta";
    if (mobile) {
      await navigate("/portfolio/");
      await showMenu();
      await waitFor(() => evaluate("document.querySelector('#mobile-navigation a:last-child').getAnimations().every(animation => animation.playState === 'finished')"), "menu transitions complete");
      const shot = await send("Page.captureScreenshot", {format:"png"});
      await fs.writeFile(screenshotRoot + "/mobile-menu-open.png", Buffer.from(shot.data, "base64"));
      await key("Escape", "Escape", 27);
    }
    for (const [label,path] of destinations) {
      await navigate("/");
      if (mobile) await showMenu();
      record(`${viewport}: ${label} label and target`, await evaluate(
        `document.querySelector(${JSON.stringify(link(path))}).textContent.trim() === ${JSON.stringify(label)}`));
      await keyboardActivate(link(path));
      await onRoute(path);
      if (mobile) await showMenu();
      record(`${viewport}: ${label} is the sole current page`, await evaluate(
        `document.querySelector(${JSON.stringify(link(path))}).getAttribute('aria-current') === 'page' &&
         [...document.querySelectorAll('${mobile ? "#mobile-navigation a" : ".desktop-nav a, .header-cta"}')].filter(node => node.hasAttribute('aria-current')).length === 1`));
      if (mobile) await key("Escape", "Escape", 27);
      else await keyboardActivate(".site-header > .wordmark");
      if (!mobile) await onRoute("/");
    }
    if (mobile) {
      await showMenu();
      await keyboardActivate(".mobile-menu .wordmark");
      await onRoute("/");
      record("Mobile menu logo returns to the homepage", true);
    }
    await navigate("/portfolio/a-quiet-promise/");
    if (mobile) await showMenu();
    record(`${viewport}: Our Work marks the parent of a wedding project`, await evaluate(
      `document.querySelector(${JSON.stringify(link("/portfolio/"))}).getAttribute('aria-current') === 'location'`));
    await keyboardActivate(link("/services/"));
    await onRoute("/services/");
    if (mobile) await showMenu();
    await evaluate("history.back()");
    await onRoute("/portfolio/a-quiet-promise/");
    if (mobile) await showMenu();
    await evaluate("history.forward()");
    await onRoute("/services/");
    record(`${viewport}: Back and Forward preserve routes and dismiss the menu`, true);
  }

  if (viewport === "mobile") {
    await showMenu();
    await send("Emulation.setDeviceMetricsOverride",{width:1100,height,deviceScaleFactor:1,mobile:false});
    await waitFor(() => evaluate(`!${open}`), "resize to desktop closes mobile menu");
    record("Breakpoint resize returns focus to the visible brand link", await evaluate(
      "document.activeElement === document.querySelector('.site-header > .wordmark') && getComputedStyle(document.body).overflow !== 'hidden'"));
    record("Desktop links fit at 1100px", await evaluate(`(() => {
      const bounds = [...document.querySelectorAll('.site-header > .wordmark, .desktop-nav, .header-cta')].map(node => node.getBoundingClientRect());
      return bounds.every((bound,index) => bound.width > 0 && bound.right <= innerWidth &&
        (index === 0 || bound.left >= bounds[index - 1].right));
    })()`));
    await send("Emulation.setDeviceMetricsOverride",{width,height:280,deviceScaleFactor:1,mobile:false});
    await send("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
    await showMenu();
    record("Short mobile viewport scrolls to booking with reduced motion", await reachable(".menu-booking") &&
      await evaluate("getComputedStyle(document.querySelector('.menu-booking')).animationName === 'none'"));
    await key("Escape","Escape",27);
    await send("Emulation.setDeviceMetricsOverride",{width,height,deviceScaleFactor:1,mobile:false});
    await send("Emulation.setEmulatedMedia",{features:[]});
  }
}
