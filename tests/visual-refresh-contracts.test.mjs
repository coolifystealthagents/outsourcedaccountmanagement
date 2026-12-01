import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../app/globals.css', import.meta.url), 'utf8');
const contactCss = readFileSync(new URL('../app/contact-us/contact.css', import.meta.url), 'utf8');
const researchPage = readFileSync(new URL('../app/research/page/[page]/page.tsx', import.meta.url), 'utf8');

assert.match(css, /\.blog-index\s*\{[^}]*padding-top:\s*0/, 'blog index must not retain the inherited blank band above its hero');
assert.match(css, /\.service-card-image\s*\{[^}]*height:\s*auto[^}]*aspect-ratio:\s*3\s*\/\s*2/, 'service cards must preserve the approved 3:2 artwork geometry');
assert.match(css, /\.research-card-image\s*\{[^}]*height:\s*auto[^}]*aspect-ratio:\s*3\s*\/\s*2/, 'research thumbnails must preserve visible 3:2 geometry');
assert.match(css, /\.service-directory \.card span\s*\{[^}]*margin:\s*auto\s+24px\s+24px/, 'service-card CTAs must align at the bottom');
assert.match(css, /\.workflow-card\s*\{[^}]*min-height:\s*0/, 'workflow cards must not reserve obsolete empty height');
assert.match(css, /\.workflow-card h3\s*\{[^}]*margin-top:\s*0/, 'workflow cards must not reserve a removed number label');
assert.match(css, /\.launch-steps h3\s*\{[^}]*margin-top:\s*0/, 'launch cards must not reserve a removed number label');
assert.ok(css.includes('.account-desk .homepage-hero-figure{width:min(100%,440px);margin-inline:auto}'), 'stacked homepage hero must remain intentionally bounded');
assert.ok(css.includes('.desk-feature,.service-index-hero-grid,.service-detail-hero,.blog-index-hero-grid,.research-hero-grid,.health-preview{grid-template-columns:1fr}'), 'service detail hero must stack before its title and image become cramped');
assert.doesNotMatch(css, /service-index-hero figure img,\.blog-index-hero img,\.research-hero-figure img\s*\{height:\s*280px/, 'stacked editorial heroes must not use the unstable fixed-height crop');
assert.doesNotMatch(contactCss, /\.tc-hero-grid>\.sa-form-card\s*\{[^}]*order:\s*-1/, 'contact form must not visually move ahead of the page heading and keyboard order');
assert.match(researchPage, /className="research-index-page"/, 'paginated research pages must use the research index design owner');
assert.match(researchPage, /className="research-card-image"[\s\S]*researchImage\(p\)/, 'paginated research cards must keep visible thumbnails');
assert.match(researchPage, /className="research-page-intro"/, 'paginated research pages must use the uniform library introduction');

console.log('multi-route visual refresh contracts passed');
