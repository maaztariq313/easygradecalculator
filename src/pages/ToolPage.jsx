import { Link } from 'react-router-dom'
import { Seo, SITE } from '../lib/seo'
import { TOOLS } from '../content/tools'
import { FinalGrade, WeightedGrade, GpaCalc } from '../components/Calculators'
import AdSlot from '../components/AdSlot'
import Faq from '../components/Faq'

const COMP = { final: FinalGrade, weighted: WeightedGrade, gpa: GpaCalc }

export default function ToolPage({ id }) {
  const t = TOOLS[id], Calc = COMP[id]
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebApplication', name: t.name, url: SITE + t.path, applicationCategory: 'EducationalApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: t.faq.map(x => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
  ]
  return (
    <>
      <Seo title={t.title} description={t.description} path={t.path} jsonLd={ld} />
      <div className="wrap tool">
        <div className="tool-head">
          <h1>{t.h1}</h1>
          <p className="lede">{t.lede}</p>
        </div>
        <div className="tool-grid">
          <Calc />
          <aside className="side">
            <h2>More calculators</h2>
            {Object.entries(TOOLS).filter(([k]) => k !== id).map(([k, o]) => <Link key={k} to={o.path}><strong>{o.name}</strong><span>{o.blurb}</span></Link>)}
          </aside>
        </div>
        <AdSlot />
        <article className="prose">
          {t.sections.map(s => <section key={s.h}><h2>{s.h}</h2>{s.p.map((x, i) => <p key={i}>{x}</p>)}</section>)}
          <h2>Frequently asked questions</h2>
          <Faq items={t.faq} />
        </article>
        <AdSlot />
      </div>
    </>
  )
}
