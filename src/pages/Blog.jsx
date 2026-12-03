import { Link } from 'react-router-dom'
import { Seo } from '../lib/seo'
import { usePosts } from '../lib/posts'
import AdSlot from '../components/AdSlot'

export default function Blog() {
  const { posts, loading } = usePosts()
  return (
    <div className="wrap prose">
      <Seo title="Study Guides: Grades, GPA & Exam Planning | EasyGradeCalculator" description="Clear guides on calculating grades, planning for finals and understanding GPA, with worked examples." path="/blog" />
      <h1>Study guides</h1>
      <p className="lede">Worked examples and plain explanations of grade math.</p>
      {loading ? <p>Loading…</p> : posts.length === 0 ? <p>No guides yet. Try the <Link to="/final-grade-calculator">final grade calculator</Link> meanwhile.</p> :
        <ul className="plist">{posts.map(p => <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link><p>{p.excerpt}</p></li>)}</ul>}
      <AdSlot />
    </div>
  )
}
