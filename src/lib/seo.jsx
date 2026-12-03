import { Helmet } from 'react-helmet-async'
export const SITE = (import.meta.env.VITE_SITE_URL || 'https://easygradecalculator.com').replace(/\/$/, '')

export function Seo({ title, description, path = '/', jsonLd, noindex, type = 'website' }) {
  const url = SITE + path
  const ld = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="EasyGradeCalculator" />
      <meta name="twitter:card" content="summary" />
      {ld.map((o, i) => <script key={i} type="application/ld+json">{JSON.stringify(o)}</script>)}
    </Helmet>
  )
}
