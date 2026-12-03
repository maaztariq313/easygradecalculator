// Runs before every build. Writes public/sitemap.xml with static pages + published posts.
import fs from 'node:fs'
try { process.loadEnvFile('.env') } catch {}
const SITE = (process.env.VITE_SITE_URL || 'https://easygradecalculator.com').replace(/\/$/, '')
const paths = ['/', '/final-grade-calculator', '/weighted-grade-calculator', '/gpa-calculator', '/blog', '/about', '/contact', '/privacy-policy', '/terms']
const today = new Date().toISOString().slice(0, 10)
let posts = []
const u = process.env.VITE_SUPABASE_URL, k = process.env.VITE_SUPABASE_ANON_KEY
if (u && k) {
  try {
    const r = await fetch(`${u}/rest/v1/posts?select=slug,updated_at&status=eq.published`, { headers: { apikey: k, Authorization: `Bearer ${k}` } })
    if (r.ok) posts = await r.json()
  } catch (e) { console.warn('sitemap: could not load posts:', e.message) }
}
const urls = [
  ...paths.map(p => ({ loc: SITE + p, lastmod: today })),
  ...posts.map(p => ({ loc: `${SITE}/blog/${p.slug}`, lastmod: (p.updated_at || today).slice(0, 10) })),
]
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(x => `  <url><loc>${x.loc}</loc><lastmod>${x.lastmod}</lastmod></url>`).join('\n')}\n</urlset>\n`
fs.writeFileSync('public/sitemap.xml', xml)
fs.writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log(`sitemap: ${urls.length} urls`)
