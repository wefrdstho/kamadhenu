export async function verifyHomeLinks({viewport,evaluate,navigate,key,waitFor,record}) {
  await navigate("/");
  record(viewport + ": photographic homepage sequence", await evaluate(`
    [...document.querySelectorAll('main > section, main > #work')]
      .map(section => section.id || section.className)
      .join('|') === 'home-hero|work|films|services|through-the-lens|about|enquire'
  `));
  record(viewport + ": hero is eager and lower photographs remain lazy", await evaluate(`
    document.querySelector('.hero-visual img').loading === 'eager' &&
    [...document.querySelectorAll('.home-photo img, .film-frame img')].every(image => image.loading === 'lazy')
  `));
  for (const [selector, label, path] of [
    [".home-hero .home-booking", "Book a Shoot", "/contact/"],
    [".home-hero .text-link", "Explore Our Work", "/portfolio/"],
    [".featured-caption a:first-of-type", "Explore Pre-Wedding", "/portfolio/where-we-begin/"],
    [".secondary-story .text-link", "Explore the study", "/portfolio/a-quiet-promise/"],
  ]) {
    const target = `document.querySelector(${JSON.stringify(selector)})`;
    record(viewport + ": homepage link " + label, await evaluate(
      `${target}.textContent.trim() === ${JSON.stringify(label)} &&
       ${target}.getAttribute('href') === ${JSON.stringify(path)}`));
    await evaluate(`${target}.focus()`);
    await key("Enter", "Enter", 13);
    await waitFor(() => evaluate(`location.pathname === ${JSON.stringify(path)} && !document.querySelector('.home-hero')`), label);
    await navigate("/");
  }
}
