# EasyGradeCalculator (React + Vite + Supabase)

Final grade, weighted grade and GPA calculators, a Markdown blog, an admin panel (login, posts, keyword tracker),
SEO (titles, canonicals, JSON-LD, sitemap, robots) and AdSense-ready slots.

## 1. Run it locally
```bash
npm install
cp .env.example .env     # fill in step 2 values
npm run dev
```

## 2. Supabase (database + admin login)
1. Create a project at supabase.com.
2. SQL Editor → paste all of `supabase/schema.sql` → Run. This creates `posts`, `keywords`, `admins`, security rules (RLS) and starter keywords.
3. Project Settings → API: copy the **Project URL** and the **anon public key** into `.env` (never use the service_role key in this app).
4. Authentication → Users → **Add user** (your email + a strong password). Then in the SQL Editor run:
   `insert into public.admins (user_id) select id from auth.users where email = 'YOUR-EMAIL';`
5. Authentication → Providers → Email: **turn off “Allow new users to sign up”**. Even if someone signed up, only users in `admins` can write.
6. Open `/admin`, sign in, create posts (Markdown), track keywords.

## 3. Deploy (free)
Push to GitHub → import in Vercel, Netlify or Cloudflare Pages. Build command `npm run build`, output `dist`.
Add the `.env` values as environment variables, set `VITE_SITE_URL` to your real domain, connect the domain.
The build regenerates `sitemap.xml` with every published post. Redeploy after publishing new posts (or add a deploy hook).

## 4. Google Search Console (do this on day 1)
Add the domain, submit `https://YOUR-DOMAIN/sitemap.xml`, and use URL Inspection → Request indexing for the 3 calculator pages.

## 5. AdSense: the honest checklist
- No trick exists and none is needed. Approval is about original content, required pages and a policy-clean site.
- Already in the project: About, Contact, Privacy policy (with Google ad cookie wording), Terms, fast pages, mobile layout, clear navigation.
- Before applying: set a real `VITE_CONTACT_EMAIL`, publish **15+ useful pages** (3 tools are done; write 12+ study guides in `/admin`), and make sure each guide has real worked examples, not filler.
- Apply at adsense.google.com with your domain. Verify via the AdSense code: put your publisher id in `VITE_ADSENSE_CLIENT` (looks like `ca-pub-1234…`) and redeploy.
- After approval: put the line AdSense gives you into `public/ads.txt`, create an ad unit, put its slot id in `VITE_AD_SLOT_MAIN`, redeploy. Ads then appear below each calculator and article.
- Never click your own ads, never buy traffic, never ask others to click. That gets accounts banned.
- If rejected, read the reason, fix it, and reapply after 1–2 weeks of real improvement.
- Payment: Google pays only after your balance reaches the minimum (US$100 for USD accounts), around the 21st–26th of the following month.

## 6. Writing content that ranks (topic, not just keywords)
1. Pick a row from the **Keywords** tab. Check real volume in Search Console or OpenSEO and fill it in. The starter list is a set of ideas, not verified numbers.
2. Open the top 5 Google results. List the entities and terms they all use (formula, example, edge cases, cutoffs…).
3. In the post editor paste those terms into “Related terms”. Click “Copy AI writing prompt”, paste it into Claude, then edit the draft: check every number yourself and add your own example.
4. Publish only when coverage is high and the answer is correct. Link the post to the matching calculator and vice versa.
5. Aim for 2–3 posts per week. Check Search Console after 2–4 weeks and expand pages that sit at positions 8–30.

## 7. Known limits
- This is a client-side React app. Google renders JavaScript, but static pre-rendering is more robust. When you have traction, move to `vite-react-ssg` or Next.js.
- Calculators use standard formulas (simple weighted average, unweighted 4.0 GPA). Cutoffs, rounding and curves vary by school, which the pages say.
- New sites rank slowly. Treat month 1 as setup, month 2–3 as first traffic.
# easygradecalculator
