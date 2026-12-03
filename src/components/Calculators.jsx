import { useState } from 'react'

const num = v => (v === '' || v == null || isNaN(+v)) ? null : +v
export const letter = p => p >= 90 ? 'A' : p >= 80 ? 'B' : p >= 70 ? 'C' : p >= 60 ? 'D' : 'F'
const f1 = n => (Math.round(n * 10) / 10).toString()
const f2 = n => (Math.round(n * 100) / 100).toFixed(2)

function Field({ label, value, onChange, suffix, hint, step = 'any' }) {
  return (
    <label className="field">
      <span>{label}</span>
      <span className="inp">
        <input type="number" inputMode="decimal" step={step} value={value} onChange={e => onChange(e.target.value)} />
        {suffix && <em>{suffix}</em>}
      </span>
      {hint && <small>{hint}</small>}
    </label>
  )
}

/* ---------- Final grade ---------- */
const needed = (cur, w, target) => (target - cur * (1 - w / 100)) / (w / 100)

export function FinalGrade() {
  const [cur, setCur] = useState('91')
  const [w, setW] = useState('20')
  const [t, setT] = useState('90')
  const c = num(cur), fw = num(w), tg = num(t)
  const ok = c != null && fw != null && tg != null && fw > 0 && fw <= 100
  const req = ok ? needed(c, fw, tg) : null
  let main = '—', note = 'Fill in all three boxes.'
  if (ok) {
    if (req <= 0) { main = 'Safe'; note = `You keep ${f1(tg)}% even if you score 0% on the final.` }
    else if (req > 100) { main = `${f1(req)}%`; note = 'More than 100% is needed. Ask about extra credit or pick a lower target.' }
    else { main = `${f1(req)}%`; note = `Score at least this on the final to finish with ${f1(tg)}% (${letter(tg)}).` }
  }
  return (
    <div className="sheet" id="calculator">
      <h2 className="sheet-h">Score needed on the final</h2>
      <Field label="Current grade" value={cur} onChange={setCur} suffix="%" hint="Your grade before the final." />
      <Field label="Final exam weight" value={w} onChange={setW} suffix="%" hint="Find it in your syllabus." />
      <Field label="Grade you want" value={t} onChange={setT} suffix="%" />
      <div className="result" aria-live="polite">
        <div className={'stamp' + (ok && req > 100 ? ' warn' : '')}>{main}</div>
        <p>{note}</p>
      </div>
      {ok && (
        <table className="tbl">
          <caption>Needed on the final for each letter</caption>
          <tbody>
            {[['A', 90], ['B', 80], ['C', 70], ['D', 60]].map(([l, p]) => {
              const r = needed(c, fw, p)
              return <tr key={l}><th scope="row">{l} ({p}%)</th><td>{r <= 0 ? 'Already secured' : r > 100 ? `Not possible (${f1(r)}%)` : `${f1(r)}%`}</td></tr>
            })}
          </tbody>
        </table>
      )}
    </div>
  )
}

/* ---------- Weighted grade ---------- */
export function WeightedGrade() {
  const [rows, setRows] = useState([
    { n: 'Homework', g: '90', w: '20' }, { n: 'Quizzes', g: '85', w: '20' },
    { n: 'Midterm', g: '78', w: '25' }, { n: 'Project', g: '92', w: '35' },
  ])
  const set = (i, k, v) => setRows(r => r.map((x, j) => j === i ? { ...x, [k]: v } : x))
  const valid = rows.filter(r => num(r.g) != null && num(r.w) != null && +r.w > 0)
  const tw = valid.reduce((s, r) => s + +r.w, 0)
  const avg = tw > 0 ? valid.reduce((s, r) => s + +r.g * +r.w, 0) / tw : null
  return (
    <div className="sheet" id="calculator">
      <h2 className="sheet-h">Weighted grade</h2>
      <div className="rows head"><span>Category</span><span>Grade %</span><span>Weight %</span><span /></div>
      {rows.map((r, i) => (
        <div className="rows" key={i}>
          <input aria-label={`Category ${i + 1} name`} value={r.n} onChange={e => set(i, 'n', e.target.value)} />
          <input aria-label={`Category ${i + 1} grade`} type="number" inputMode="decimal" value={r.g} onChange={e => set(i, 'g', e.target.value)} />
          <input aria-label={`Category ${i + 1} weight`} type="number" inputMode="decimal" value={r.w} onChange={e => set(i, 'w', e.target.value)} />
          <button className="x" aria-label={`Remove category ${i + 1}`} onClick={() => setRows(rs => rs.filter((_, j) => j !== i))}>×</button>
        </div>
      ))}
      <button className="btn alt" onClick={() => setRows(r => [...r, { n: '', g: '', w: '' }])}>Add category</button>
      <div className="result" aria-live="polite">
        <div className="stamp">{avg == null ? '—' : `${f1(avg)}%`}</div>
        <p>{avg == null ? 'Enter at least one grade and weight.' : `That is a ${letter(avg)}. ${Math.abs(tw - 100) < 0.01 ? 'Your weights add up to 100%.' : tw < 100 ? `Your weights add up to ${f1(tw)}%, so ${f1(100 - tw)}% of the course is still ungraded. This is your grade so far.` : `Your weights add up to ${f1(tw)}%, which is over 100%. Check the syllabus.`}`}</p>
      </div>
    </div>
  )
}

/* ---------- GPA ---------- */
const PTS = { 'A+': 4, A: 4, 'A-': 3.7, 'B+': 3.3, B: 3, 'B-': 2.7, 'C+': 2.3, C: 2, 'C-': 1.7, 'D+': 1.3, D: 1, 'D-': 0.7, F: 0 }

export function GpaCalc() {
  const [rows, setRows] = useState([
    { n: 'Calculus', c: '4', g: 'A' }, { n: 'English', c: '3', g: 'B+' },
    { n: 'History', c: '3', g: 'B' }, { n: 'Biology', c: '4', g: 'A-' },
  ])
  const [pg, setPg] = useState('')
  const [pc, setPc] = useState('')
  const set = (i, k, v) => setRows(r => r.map((x, j) => j === i ? { ...x, [k]: v } : x))
  const valid = rows.filter(r => num(r.c) != null && +r.c > 0)
  const cr = valid.reduce((s, r) => s + +r.c, 0)
  const qp = valid.reduce((s, r) => s + +r.c * PTS[r.g], 0)
  const sem = cr > 0 ? qp / cr : null
  const pgn = num(pg), pcn = num(pc)
  const cum = sem != null && pgn != null && pcn != null && pcn >= 0 ? (pgn * pcn + qp) / (pcn + cr) : null
  return (
    <div className="sheet" id="calculator">
      <h2 className="sheet-h">GPA (4.0 scale)</h2>
      <div className="rows gpa head"><span>Course</span><span>Credits</span><span>Grade</span><span /></div>
      {rows.map((r, i) => (
        <div className="rows gpa" key={i}>
          <input aria-label={`Course ${i + 1} name`} value={r.n} onChange={e => set(i, 'n', e.target.value)} />
          <input aria-label={`Course ${i + 1} credits`} type="number" inputMode="decimal" value={r.c} onChange={e => set(i, 'c', e.target.value)} />
          <select aria-label={`Course ${i + 1} grade`} value={r.g} onChange={e => set(i, 'g', e.target.value)}>{Object.keys(PTS).map(k => <option key={k}>{k}</option>)}</select>
          <button className="x" aria-label={`Remove course ${i + 1}`} onClick={() => setRows(rs => rs.filter((_, j) => j !== i))}>×</button>
        </div>
      ))}
      <button className="btn alt" onClick={() => setRows(r => [...r, { n: '', c: '3', g: 'A' }])}>Add course</button>
      <details className="cum"><summary>Add your previous GPA for a cumulative GPA</summary>
        <Field label="Current cumulative GPA" value={pg} onChange={setPg} step="0.01" />
        <Field label="Credits completed so far" value={pc} onChange={setPc} />
      </details>
      <div className="result" aria-live="polite">
        <div className="stamp">{sem == null ? '—' : f2(sem)}</div>
        <p>{sem == null ? 'Add at least one course with credits.' : `Semester GPA from ${cr} credits and ${f1(qp)} quality points.`}{cum != null && <strong> Cumulative GPA: {f2(cum)}.</strong>}</p>
      </div>
    </div>
  )
}
