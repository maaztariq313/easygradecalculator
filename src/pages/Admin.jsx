import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'
import { Seo } from '../lib/seo'

const slugify = s => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
const blank = { id: null, title: '', slug: '', excerpt: '', content: '', meta_title: '', meta_description: '', target_keywords: '', status: 'draft', published_at: null }

export default function Admin() {
  const [session, setSession] = useState(undefined)
  const [isAdmin, setIsAdmin] = useState(null)
  const [adminError, setAdminError] = useState(null)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) { setIsAdmin(null); return }
    let active = true
    setIsAdmin(null)
    setAdminError(null)
    supabase
      .from('admins')
      .select('user_id')
      .eq('user_id', session.user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return
        if (error) console.error('Admin check failed:', error)
        setAdminError(error ? error.message : null)
        setIsAdmin(!!data)
      })
    return () => { active = false }
  }, [session])

  let body
  if (!supabase) {
    body = <p>Supabase is not configured. Copy <code>.env.example</code> to <code>.env</code> and add your project URL and anon key, then restart <code>npm run dev</code>.</p>
  } else if (session === undefined) {
    body = <p>Loading…</p>
  } else if (!session) {
    body = <Login />
  } else if (isAdmin === null) {
    body = <p>Checking access…</p>
  } else if (!isAdmin) {
    body = (
      <>
        <p>You are signed in as {session.user.email}, but this account is not in the <code>admins</code> table. See README step 2.</p>
        <p className="small">Your user ID: <code>{session.user.id}</code></p>
        {adminError && <p className="err" role="alert">Database error: {adminError}</p>}
        <button className="btn" onClick={() => supabase.auth.signOut()}>Sign out</button>
      </>
    )
  } else {
    body = <Panel email={session.user.email} />
  }

  return (
    <div className="wrap admin">
      <Seo title="Admin" description="Admin" path="/admin" noindex />
      {body}
    </div>
  )
}

function Login() {
  const [email, setEmail] = useState(''), [pw, setPw] = useState(''), [err, setErr] = useState('')
  async function go(e) {
    e.preventDefault(); setErr('')
    const { error } = await supabase.auth.signInWithPassword({ email, password: pw })
    if (error) setErr(error.message)
  }
  return (
    <form onSubmit={go} className="sheet narrow">
      <h1 className="sheet-h">Admin sign in</h1>
      <label className="field"><span>Email</span><input type="email" value={email} onChange={e => setEmail(e.target.value)} required autoComplete="username" /></label>
      <label className="field"><span>Password</span><input type="password" value={pw} onChange={e => setPw(e.target.value)} required autoComplete="current-password" /></label>
      {err && <p className="err" role="alert">{err}</p>}
      <button className="btn">Sign in</button>
    </form>
  )
}

function Panel({ email }) {
  const [tab, setTab] = useState('posts')
  return (
    <>
      <div className="adminbar">
        <h1>Admin</h1>
        <span className="small">{email}</span>
        <button className={'btn ' + (tab === 'posts' ? '' : 'alt')} onClick={() => setTab('posts')}>Posts</button>
        <button className={'btn ' + (tab === 'keywords' ? '' : 'alt')} onClick={() => setTab('keywords')}>Keywords</button>
        <button className="btn alt" onClick={() => supabase.auth.signOut()}>Sign out</button>
      </div>
      {tab === 'posts' ? <Posts /> : <Keywords />}
    </>
  )
}

function Posts() {
  const [list, setList] = useState([]), [f, setF] = useState(null), [terms, setTerms] = useState(''), [msg, setMsg] = useState('')
  const load = () => supabase.from('posts').select('*').order('updated_at', { ascending: false }).then(({ data }) => setList(data || []))
  useEffect(() => { load() }, [])

  const words = useMemo(() => (f?.content || '').trim().split(/\s+/).filter(Boolean).length, [f?.content])
  const cov = useMemo(() => {
    const t = terms.split(',').map(s => s.trim()).filter(Boolean)
    const body = ((f?.title || '') + ' ' + (f?.content || '')).toLowerCase()
    return t.map(x => ({ term: x, hit: body.includes(x.toLowerCase()) }))
  }, [terms, f?.content, f?.title])
  const covPct = cov.length ? Math.round(100 * cov.filter(c => c.hit).length / cov.length) : null

  const edit = p => {
    setF({ ...p, target_keywords: (p.target_keywords || []).join(', '), meta_title: p.meta_title || '', meta_description: p.meta_description || '' })
    setMsg('')
  }
  const up = (k, v) => setF(x => ({ ...x, [k]: v }))

  async function save(status) {
    if (!f.title) return setMsg('Add a title first.')
    const row = {
      title: f.title,
      slug: f.slug || slugify(f.title),
      excerpt: f.excerpt,
      content: f.content,
      meta_title: f.meta_title || null,
      meta_description: f.meta_description || null,
      target_keywords: f.target_keywords.split(',').map(s => s.trim()).filter(Boolean),
      status,
    }
    if (status === 'published' && !f.published_at) row.published_at = new Date().toISOString()
    const { data, error } = f.id
      ? await supabase.from('posts').update(row).eq('id', f.id).select().single()
      : await supabase.from('posts').insert(row).select().single()
    if (error) return setMsg('Error: ' + error.message)
    setMsg(status === 'published' ? 'Published.' : 'Saved as draft.')
    edit(data)
    load()
  }

  async function del() {
    if (!f.id || !confirm('Delete this post?')) return
    const { error } = await supabase.from('posts').delete().eq('id', f.id)
    if (error) return setMsg('Error: ' + error.message)
    setF(null)
    load()
  }

  const prompt = () => `Write a helpful, original article for students titled "${f.title}".
Primary keywords: ${f.target_keywords || '(add some)'}.
Cover these related entities and terms naturally, where they fit: ${terms || '(add NLP terms)'}.
Requirements: answer the question directly in the first two sentences; include the formula and a worked example with real numbers; add an FAQ with 4 questions; 1,200 to 1,600 words; Markdown with H2/H3 headings; plain, accurate language; do not invent statistics or quotes.`

  if (!f) return (
    <>
      <p><button className="btn" onClick={() => edit(blank)}>New post</button></p>
      <table className="tbl wide">
        <thead><tr><th>Title</th><th>Status</th><th>Updated</th></tr></thead>
        <tbody>
          {list.map(p => (
            <tr key={p.id}>
              <td><button className="link" onClick={() => edit(p)}>{p.title}</button></td>
              <td>{p.status}</td>
              <td>{new Date(p.updated_at).toLocaleDateString()}</td>
            </tr>
          ))}
          {list.length === 0 && <tr><td colSpan="3">No posts yet. Create your first one.</td></tr>}
        </tbody>
      </table>
    </>
  )

  return (
    <div className="editor">
      <div className="ed-main">
        <button className="link" onClick={() => setF(null)}>← All posts</button>
        <label className="field"><span>Title</span><input value={f.title} onChange={e => up('title', e.target.value)} /></label>
        <label className="field"><span>URL slug</span><input value={f.slug} placeholder={slugify(f.title)} onChange={e => up('slug', slugify(e.target.value))} /></label>
        <label className="field"><span>Short summary (shown in lists)</span><textarea rows="2" value={f.excerpt} onChange={e => up('excerpt', e.target.value)} /></label>
        <label className="field"><span>Content (Markdown)</span><textarea rows="22" value={f.content} onChange={e => up('content', e.target.value)} /></label>
      </div>
      <div className="ed-side">
        <label className="field"><span>Meta title</span><input value={f.meta_title} onChange={e => up('meta_title', e.target.value)} /><small>{f.meta_title.length}/60 characters</small></label>
        <label className="field"><span>Meta description</span><textarea rows="3" value={f.meta_description} onChange={e => up('meta_description', e.target.value)} /><small>{f.meta_description.length}/160 characters</small></label>
        <label className="field"><span>Target keywords (comma separated)</span><input value={f.target_keywords} onChange={e => up('target_keywords', e.target.value)} /></label>
        <div className="semantic">
          <h3>Topic coverage check</h3>
          <label className="field"><span>Related terms (comma separated)</span><textarea rows="3" value={terms} onChange={e => setTerms(e.target.value)} placeholder="weighted average, syllabus, final exam weight, letter grade" /></label>
          <p className="small">{words} words{covPct != null && ` · ${covPct}% of terms covered`}</p>
          <ul className="terms">
            {cov.map(c => <li key={c.term} className={c.hit ? 'hit' : 'miss'}>{c.hit ? '✓' : '✗'} {c.term}</li>)}
          </ul>
          <button className="btn alt" onClick={() => navigator.clipboard.writeText(prompt()).then(() => setMsg('AI prompt copied. Paste it into Claude, then edit the draft.'))}>Copy AI writing prompt</button>
        </div>
        <div className="actions">
          <button className="btn alt" onClick={() => save('draft')}>Save draft</button>
          <button className="btn" onClick={() => save('published')}>{f.status === 'published' ? 'Update published post' : 'Publish'}</button>
          {f.id && <button className="btn danger" onClick={del}>Delete</button>}
        </div>
        {msg && <p role="status">{msg}</p>}
      </div>
    </div>
  )
}

function Keywords() {
  const [rows, setRows] = useState([])
  const [k, setK] = useState({ keyword: '', monthly_volume: '', difficulty: '', target_url: '' })
  const [msg, setMsg] = useState('')

  const load = () => supabase.from('keywords').select('*').order('created_at', { ascending: false }).then(({ data }) => setRows(data || []))
  useEffect(() => { load() }, [])

  async function add(e) {
    e.preventDefault()
    const { error } = await supabase.from('keywords').insert({
      keyword: k.keyword.trim().toLowerCase(),
      monthly_volume: k.monthly_volume === '' ? null : +k.monthly_volume,
      difficulty: k.difficulty === '' ? null : +k.difficulty,
      target_url: k.target_url || null,
    })
    if (error) return setMsg(error.message)
    setMsg('')
    setK({ keyword: '', monthly_volume: '', difficulty: '', target_url: '' })
    load()
  }

  const patch = async (id, v) => { await supabase.from('keywords').update(v).eq('id', id); load() }
  const del = async id => { await supabase.from('keywords').delete().eq('id', id); load() }

  return (
    <>
      <form className="kwform" onSubmit={add}>
        <input placeholder="keyword" value={k.keyword} onChange={e => setK({ ...k, keyword: e.target.value })} required />
        <input placeholder="volume" type="number" value={k.monthly_volume} onChange={e => setK({ ...k, monthly_volume: e.target.value })} />
        <input placeholder="difficulty" type="number" value={k.difficulty} onChange={e => setK({ ...k, difficulty: e.target.value })} />
        <input placeholder="/target-url" value={k.target_url} onChange={e => setK({ ...k, target_url: e.target.value })} />
        <button className="btn">Add</button>
      </form>
      {msg && <p className="err">{msg}</p>}
      <p className="small">Volumes start empty on purpose: fill them from Search Console or a keyword tool before you write.</p>
      <div className="scroll">
        <table className="tbl wide">
          <thead><tr><th>Keyword</th><th>Volume</th><th>KD</th><th>Target</th><th>Status</th><th /></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
                <td>{r.keyword}</td>
                <td><input className="mini" type="number" defaultValue={r.monthly_volume ?? ''} onBlur={e => patch(r.id, { monthly_volume: e.target.value === '' ? null : +e.target.value })} /></td>
                <td><input className="mini" type="number" defaultValue={r.difficulty ?? ''} onBlur={e => patch(r.id, { difficulty: e.target.value === '' ? null : +e.target.value })} /></td>
                <td>{r.target_url}</td>
                <td>
                  <select value={r.status} onChange={e => patch(r.id, { status: e.target.value })}>
                    {['to validate', 'planned', 'writing', 'published', 'skip'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </td>
                <td><button className="link" onClick={() => del(r.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}