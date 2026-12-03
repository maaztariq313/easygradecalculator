import { Link } from 'react-router-dom'
import { Seo } from '../lib/seo'
export default function NotFound() {
  return <div className="wrap prose"><Seo title="Page not found | EasyGradeCalculator" description="This page does not exist." noindex /><h1>Page not found</h1><p>That link may be old. Go to the <Link to="/">grade calculators</Link>.</p></div>
}
