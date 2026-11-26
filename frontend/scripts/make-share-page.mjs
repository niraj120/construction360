// Turns dist-share/index.html into dist-share/share.html: the same app as a page body
// (no <html>/<head>/<body> wrapper), which is the format the hosted share page expects.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist-share')
const html = readFileSync(path.join(dir, 'index.html'), 'utf8')

const pick = (re) => [...html.matchAll(re)].map((m) => m[0])
const fonts = pick(/<link[^>]+fonts\.(googleapis|gstatic)\.com[^>]*>/g)
const styles = pick(/<link rel="stylesheet"[^>]+\.\/assets\/[^>]+>/g)
const preloads = pick(/<link rel="modulepreload"[^>]+>/g)
const entry = pick(/<script type="module"[^>]+src="\.\/assets\/[^"]+"[^>]*><\/script>/g)

if (!styles.length || !entry.length) throw new Error('Could not find built CSS/JS in dist-share/index.html')

// Opens in light mode (as presented) unless the viewer picked dark with the in-app toggle.
const theme = `<script>
  (function () {
    var saved = null;
    try { saved = localStorage.getItem('fo-theme') } catch (e) {}
    document.documentElement.classList.toggle('dark', saved === 'dark');
  })();
</script>`

// Same-origin assets don't need CORS mode; dropping `crossorigin` avoids blocked CSS on hosts without CORS headers.
const noCors = (tag) => tag.replace(/\s+crossorigin(="[^"]*")?/g, '')

const page = [
  '<title>Quality 360</title>',
  '<meta name="theme-color" content="#0a0f1a">',
  ...fonts,
  theme,
  ...styles.map(noCors),
  ...preloads.map(noCors),
  '<div id="root"></div>',
  ...entry.map(noCors),
  '',
].join('\n')

writeFileSync(path.join(dir, 'share.html'), page)
console.log('wrote dist-share/share.html')

// The shareable build must not ship company-specific assets (Lodha signage photo, brand notes, logo).
for (const f of ['brand/hero-1.jpg', 'brand/README.md', 'brand/logo.svg', 'brand/logo.png']) {
  rmSync(path.join(dir, f), { force: true })
}
console.log('removed company-specific assets from dist-share')
