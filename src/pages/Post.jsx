import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { marked } from 'marked'
import DOMPurify from 'dompurify'
import { supabase } from '../lib/supabase'
import { Seo, SITE } from '../lib/seo'
import AdSlot from '../components/AdSlot'
import NotFound from './NotFound'

export default function Post() {
  const { slug } = useParams()
  const [post, setPost] = useState(undefined)
  useEffect(() => {
    setPost(undefined)
    if (!supabase) { setPost(null); return }
    supabase.from('posts').select('*').eq('slug', slug).eq('status', 'published').maybeSingle().then(({ data }) => setPost(data || null))
  }, [slug])
  if (post === undefined) return <div className="wrap prose"><p>Loading…</p></div>
  if (post === null) return <NotFound />
  const html = DOMPurify.sanitize(marked.parse(post.content || ''))
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: post.title, description: post.meta_description || post.excerpt, datePublished: post.published_at, dateModified: post.updated_at, mainEntityOfPage: `${SITE}/blog/${post.slug}`, author: { '@type': 'Organization', name: 'EasyGradeCalculator' }, publisher: { '@type': 'Organization', name: 'EasyGradeCalculator' } }
  return (
    <article className="wrap prose">
      <Seo title={post.meta_title || `${post.title} | EasyGradeCalculator`} description={post.meta_description || post.excerpt} path={`/blog/${post.slug}`} jsonLd={ld} type="article" />
      <p className="small"><Link to="/blog">← Study guides</Link></p>
      <h1>{post.title}</h1>
      <p className="small">Published {new Date(post.published_at || post.created_at).toLocaleDateString('en-US', { dateStyle: 'long' })}</p>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <AdSlot />
      <p><Link className="btn" to="/final-grade-calculator">Try the final grade calculator</Link></p>
    </article>
  )
}
