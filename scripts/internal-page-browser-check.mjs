export async function verifyInternalPage({route,viewport,width,evaluate,record}) {
  if (route === "/portfolio/") {
    record(viewport + ": exhibition leads with pre-wedding and one focus stop per study", await evaluate(`
      document.querySelector('.project-image-link').getAttribute('href') === '/portfolio/where-we-begin/' &&
      [...document.querySelectorAll('.project-preview')].every(project =>
        project.querySelectorAll('a').length === 1 && project.textContent.includes('Stock photo concept')) &&
      document.querySelector('.project-preview-image').getBoundingClientRect().top < innerHeight
    `));
  } else if (route.startsWith("/portfolio/")) {
    record(viewport + ": project essay has credited hero, both references and contextual booking", await evaluate(`
      document.querySelector('.project-hero figcaption').textContent.includes('stock photograph') &&
      document.querySelectorAll('.project-gallery figure').length === 2 &&
      !!document.querySelector('.gallery-context figcaption') &&
      !!document.querySelector('.gallery-detail figcaption') &&
      document.querySelector('.project-booking a').getAttribute('href') ===
        '/contact/?shoot=' + document.querySelector('.project-page').dataset.projectCategory &&
      !!document.querySelector('.related-grid h3')
    `));
  } else if (route === "/services/") {
    record(viewport + ": two visual specialties and all 11 grouped secondary categories", await evaluate(`
      document.querySelectorAll('.featured-service img').length === 2 &&
      !!document.querySelector('.featured-service#pre-wedding a[href="/contact/?shoot=pre-wedding"]') &&
      [...document.querySelectorAll('.service-group')].map(group => group.querySelectorAll('details').length).join() === '3,4,4' &&
      new Set([...document.querySelectorAll('.service-directory details')].map(item => item.id)).size === 11
    `));
  } else if (route === "/films/") {
    record(viewport + ": disclosed noninteractive film still with responsive source", await evaluate(`
      document.querySelector('.film-editorial figcaption').textContent.includes('Concept only / No video') &&
      !document.querySelector('.film-poster video, .film-poster button, .film-poster a') &&
      document.querySelector('.film-poster img').currentSrc.endsWith('${width <= 900 ? "hero-900.webp" : "hero.webp"}')
    `));
  } else if (route === "/about/") {
    record(viewport + ": studio image credited and future facts marked", await evaluate(`
      document.querySelector('.studio-introduction figcaption').textContent.includes('stock photograph') &&
      document.querySelector('.studio-details').textContent.includes('awaiting confirmation')
    `));
  } else if (route === "/contact/") {
    record(viewport + ": concise contact opening exposes the first field", await evaluate(`
      document.querySelector('#name').getBoundingClientRect().bottom < innerHeight &&
      document.querySelector('form').getAttribute('aria-describedby') === 'enquiry-privacy' &&
      !document.querySelector('a[href*="wa.me"]')
    `));
  }
}
