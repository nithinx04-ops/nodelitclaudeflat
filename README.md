# NodeLit — Final Build

A calm, static single-page site (no scroll-story/cinematic animation — just a header
solidify-on-scroll and a subtle hero image parallax, same feel as your reference file).
Real image files throughout — nothing is embedded as base64, so the page loads fast and
the assets are easy to swap later.

## Files
```
index.html      full page: hero → objective → three barriers → six initiatives
                 (bento grid) → accessibility philosophy → impact → Crevorum footer
style.css       design system + layout + responsive rules
script.js       header scroll state, mobile menu, subtle hero parallax — nothing else
assets/
  hero-field.jpg          aerial farmland sunset photo (raster — kept as JPG since a
                           photo can't be usefully vectorized)
  nodelit-symbol.svg      NodeLit icon mark (vector)
  nodelit-wordmark.svg    NodeLit wordmark (vector)
  crevorum-crescent.svg   Crevorum Studios icon mark (vector)
  crevorum-wordmark.svg   Crevorum Studios wordmark (vector)
  favicon.svg             vector favicon (modern browsers)
  favicon.png             PNG fallback favicon (older browsers / Safari pinned tabs)
vercel.json     clean URLs config
```

## What changed from your uploaded file
- **Images are real files**, not base64 — your original file was 6.4MB because the
  hero photo and all four logos were inlined as base64 strings. Zipped, this version
  is 381KB.
- **Header lockup**: icon + wordmark sit close together on the left, nav links on the
  right — no big gap.
- **Hero**: your aerial farmland photo as the background, NodeLit icon + wordmark
  centered on top of it.
- **The six initiatives** are now a bento-style grid (two wide "featured" cards for
  Hub and Legal, four standard cards in between) with tag labels and meta chips,
  instead of a plain numbered row list.
- **SEO**: full meta description/keywords, Open Graph + Twitter Card tags, canonical
  URL, and Organization JSON-LD structured data pointing at Crevorum Studios as founder.
- **Crevorum Studios** is credited at the very end, in the footer, as the studio that
  built and maintains NodeLit — matches your "last, have Crevorum Studios" note.

## Logos are now vector (SVG)
All four logo files (NodeLit symbol/wordmark, Crevorum crescent/wordmark) were traced
from the original PNGs into clean vector paths — same shapes, pixel-accurate, but now
they scale to any size with no blur and load faster (a few KB each instead of ~30KB).
The favicon is served as SVG with a PNG fallback for older browsers. The hero photo
stays as a JPG since it's a real photograph, not artwork — vectorizing a photo just
turns it into a blurry mess of shapes, so raster is the right format for that one file.

## Deploy to Vercel
1. **Dashboard**: vercel.com → Add New → Project → Upload this folder → Framework
   preset **Other** (static, no build command) → Deploy.
2. **CLI**: `npm i -g vercel`, then `cd nodelit-final && vercel`.
3. **GitHub**: push the folder, import in Vercel with the same "Other" preset.

Before deploying, update the `og:url` / `canonical` tags in `index.html` if your
final domain isn't `nodelit.vercel.app`.
