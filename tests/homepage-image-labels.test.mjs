import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../app/page.tsx', import.meta.url), 'utf8');
const components = readFileSync(new URL('../app/components.tsx', import.meta.url), 'utf8');
const layout = readFileSync(new URL('../app/layout.tsx', import.meta.url), 'utf8');
const heroAsset = readFileSync(new URL('../public/account-team.jpg', import.meta.url));
const imageTags = (source) => [...source.matchAll(/<img\b[^>]*>/gs)].map(([tag]) => tag);
const pageImages = imageTags(page);
const sharedImages = imageTags(components);
const renderedImages = [...pageImages, ...sharedImages, ...sharedImages];
const missingLabels = renderedImages.filter((tag) => {
  const alt = tag.match(/\balt\s*=\s*(["'])(.*?)\1/s);
  return !alt || !alt[2].trim();
});
const hiddenLabels = renderedImages.filter((tag) => /\baria-hidden\s*=\s*["']true["']/.test(tag));
const jpegDimensions = (buffer) => {
  const sofMarkers = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let offset = 2;
  while (offset < buffer.length) {
    while (buffer[offset] === 0xff) offset += 1;
    const marker = buffer[offset++];
    if (sofMarkers.has(marker)) {
      return { height: buffer.readUInt16BE(offset + 3), width: buffer.readUInt16BE(offset + 5) };
    }
    if (marker === 0xd9 || marker === 0xda) break;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) continue;
    const length = buffer.readUInt16BE(offset);
    if (length < 2) throw new Error('invalid JPEG segment length');
    offset += length;
  }
  throw new Error('JPEG dimensions could not be read');
};

assert.equal(renderedImages.length, 10, 'homepage image inventory changed');
const heroTag = pageImages.find((tag) => tag.includes('src="/account-team.jpg"'));
assert.ok(heroTag, 'homepage hero image tag was not found');
assert.match(heroTag, /width="640"/, 'homepage hero must declare its rendered width');
assert.match(heroTag, /height="720"/, 'homepage hero must declare its rendered height');
assert.match(heroTag, /fetchPriority="high"/, 'homepage hero must remain high priority');
assert.doesNotMatch(page, /stealth-agents-filipina-virtual-assistant\.webp/, 'homepage must not reuse the Stealth Agents hero');
assert.doesNotMatch(page, /portfolio-board|client-account-support\.webp/, 'homepage hero must not retain the fabricated portfolio overlay or unrelated illustration');
assert.deepEqual([...heroAsset.subarray(0, 3)], [0xff, 0xd8, 0xff], 'homepage hero must remain a valid JPEG asset');
assert.deepEqual(jpegDimensions(heroAsset), { width: 1600, height: 1200 }, 'homepage hero intrinsic dimensions changed');
assert.equal(missingLabels.length, 0, `found ${missingLabels.length} rendered homepage images without labels`);
assert.equal(hiddenLabels.length, 0, `found ${hiddenLabels.length} rendered homepage image labels hidden from assistive technology`);
assert.equal((page.match(/<h1\b/g) || []).length, 1, 'homepage must render exactly one H1');
const title = layout.match(/default:\s*(["'])(.*?)\1/s)?.[2];
assert.ok(title, 'homepage metadata title was not found');
assert.ok(title.length >= 30 && title.length <= 60, `homepage title length ${title.length} is outside 30-60 characters`);
console.log(`homepage contract passed: ${renderedImages.length} labeled images, 1 H1, title length ${title.length}`);
