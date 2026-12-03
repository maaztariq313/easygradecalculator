export default function Faq({ items }) {
  return <div className="faq">{items.map(x => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div>
}
