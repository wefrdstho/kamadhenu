import fs from 'node:fs/promises';

export async function verifyAccessibility({send,evaluate,navigate,waitFor,record}) {
  const source = await fs.readFile('.qa-tools/package/axe.min.js','utf8');
  const report = { engine: 'axe-core 4.14.1, temporary local QA tool; no application dependency', results: [] };
  const scan = () => evaluate(`axe.run(document, {runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21aa','best-practice']}}).then(r=>({violations:r.violations,incomplete:r.incomplete.map(x=>({id:x.id,impact:x.impact,nodes:x.nodes.map(n=>({target:n.target,summary:n.failureSummary}))})),passes:r.passes.map(x=>x.id)}))`);
  for (const width of [390,1440]) {
    await send('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false});
    for (const route of ['/', '/portfolio/', '/portfolio/a-quiet-promise/', '/portfolio/where-we-begin/', '/films/', '/services/', '/about/', '/contact/']) {
      await navigate(route);
      await evaluate(source);
      report.results.push({width,route,...await scan()});
      if (width === 390 && route === '/portfolio/') {
        await evaluate("document.querySelector('.site-header > .menu-toggle').click()");
        await waitFor(() => evaluate("document.querySelector('.mobile-menu').open"), "mobile menu opens for axe");
        await evaluate("Promise.all(document.querySelector('.mobile-menu').getAnimations({subtree:true}).map(animation => animation.finished))");
        report.results.push({width,route,state:'menu open',...await scan()});
      } else if (width === 390 && route === '/services/') {
        await evaluate("document.querySelector('#newborn summary').click()");
        await waitFor(() => evaluate("document.querySelector('#newborn').open"), "service brief opens for axe");
        report.results.push({width,route,state:'service brief open',...await scan()});
      } else if (width === 390 && route === '/contact/') {
        await evaluate("document.querySelector('button[type=submit]').click()");
        await waitFor(() => evaluate("document.activeElement.classList.contains('error-summary')"), "validation errors ready for axe");
        report.results.push({width,route,state:'validation errors',...await scan()});
      }
    }
  }
  await fs.writeFile('docs/phase5c-axe-results.json',JSON.stringify(report,null,2));
  record('No automated axe violations on audited routes', report.results.every(result=>result.violations.length===0));
  record('axe scan completed for 16 route/viewport combinations and three interactive states',report.results.length===19);
}
