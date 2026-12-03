import { Link } from 'react-router-dom'
import { Seo, SITE } from '../lib/seo'
import { TOOLS, HOME_FAQ } from '../content/tools'
import { FinalGrade } from '../components/Calculators'
import { usePosts } from '../lib/posts'
import AdSlot from '../components/AdSlot'
import Faq from '../components/Faq'

export default function Home() {
  const { posts } = usePosts(3)
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: 'EasyGradeCalculator', url: SITE },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: HOME_FAQ.map(x => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })) },
  ]
  return (
    <>
      <Seo title="Grade Calculator: Final Grade, Weighted Grade & GPA | EasyGradeCalculator" description="Free grade calculators for students: find the score you need on your final, calculate weighted grades and GPA. Instant results, no signup." path="/" jsonLd={ld} />
      <section className="wrap hero">
        <div>
          <h1>What do you need on the final?</h1>
          <p className="lede">Type in your current grade, the weight of the exam and the grade you want. You get the score to aim for, instantly.</p>
          <p className="small">Works for any class. Weighted categories and GPA are one click away.</p>
          <p><Link className="btn" to="/weighted-grade-calculator">Calculate a weighted grade</Link></p>
        </div>
        <FinalGrade />
      </section>
      <section className="wrap">
        <h2>All calculators</h2>
        <div className="cards">
          {Object.values(TOOLS).map(t => <Link key={t.path} to={t.path} className="card"><h3>{t.name}</h3><p>{t.blurb}</p></Link>)}
        </div>
      </section>
      <div className="wrap"><AdSlot /></div>
      {posts.length > 0 && (
        <section className="wrap">
          <h2>Study guides</h2>
          <ul className="plist">{posts.map(p => <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link><p>{p.excerpt}</p></li>)}</ul>
        </section>
      )}
      <section className="wrap prose">
        <h2>Questions students ask</h2>
        <Faq items={HOME_FAQ} />
      </section>
    </>
  )
}
