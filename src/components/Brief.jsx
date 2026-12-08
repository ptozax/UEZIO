import { useEffect, useState } from 'react'
import { CONTACT } from '../i18n.js'

// Choices are stored as indexes, so a half-filled form survives a language switch.
const KEY = 'euzio-brief'
const EMPTY = { name: '', reach: '', kinds: [], budget: 0, when: 1, desc: '' }

function load() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return EMPTY
  }
}

export default function Brief({ t, prefill }) {
  const [f, setF] = useState(load)
  const [err, setErr] = useState('')
  const [msg, setMsg] = useState('')
  const [copyLabel, setCopyLabel] = useState(null)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(f)) } catch { /* storage unavailable */ }
  }, [f])

  useEffect(() => {
    if (prefill) setF(s => (s.desc ? s : { ...s, desc: prefill }))
  }, [prefill])

  // Rebuild an already-made brief when the language changes.
  useEffect(() => { if (msg) setMsg(build()) }, [t]) // eslint-disable-line react-hooks/exhaustive-deps

  const set = k => e => setF(s => ({ ...s, [k]: e.target.value }))
  const toggle = i => setF(s => ({ ...s, kinds: s.kinds.includes(i) ? s.kinds.filter(x => x !== i) : [...s.kinds, i] }))

  function build() {
    return t.message({
      name: f.name.trim(),
      reach: f.reach.trim(),
      kinds: [...f.kinds].sort((a, b) => a - b).map(i => t.kindList[i]).join(', '),
      budget: t.budgets[f.budget],
      when: t.whens[f.when],
      desc: f.desc.trim(),
    })
  }

  function submit(e) {
    e.preventDefault()
    const miss = []
    if (!f.name.trim()) miss.push(t.miss.name)
    if (!f.reach.trim()) miss.push(t.miss.reach)
    if (!f.kinds.length) miss.push(t.miss.kinds)
    if (f.desc.trim().length < 10) miss.push(t.miss.desc)
    if (miss.length) { setErr(t.missing + miss.join(', ')); return }
    setErr('')
    setMsg(build())
    requestAnimationFrame(() => document.getElementById('out')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }

  function reset() {
    setF(EMPTY); setErr(''); setMsg('')
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(msg)
      setCopyLabel(t.copied)
    } catch {
      const r = document.createRange()
      r.selectNodeContents(document.getElementById('txt'))
      const s = getSelection(); s.removeAllRanges(); s.addRange(r)
      setCopyLabel(t.selected)
    }
    setTimeout(() => setCopyLabel(null), 2500)
  }

  const mailto = `mailto:${CONTACT.email}?subject=${encodeURIComponent(t.subject(f.name.trim()))}&body=${encodeURIComponent(msg)}`

  return (
    <section className="band brief" id="brief">
      <div className="wrap grid">
        <div>
          <h2>{t.title}</h2>
          <p className="lead">{t.lead}</p>
          <div className="contact">
            <a href={`mailto:${CONTACT.email}`}><span>{t.contact.email}</span>{CONTACT.email}</a>
            <a href={CONTACT.lineUrl}><span>{t.contact.line}</span>{CONTACT.line}</a>
            <a href={CONTACT.githubUrl}><span>{t.contact.github}</span>{CONTACT.github}</a>
          </div>
          <p className="note contact-note">{t.sampleNote}</p>
        </div>
        <div>
          <form onSubmit={submit} onReset={reset} noValidate>
            <div className="two">
              <div><label htmlFor="nm">{t.name}</label><input id="nm" autoComplete="name" placeholder={t.namePh} value={f.name} onChange={set('name')} /></div>
              <div><label htmlFor="ct">{t.reach}</label><input id="ct" placeholder={t.reachPh} value={f.reach} onChange={set('reach')} /></div>
            </div>
            <fieldset>
              <legend>{t.kinds}</legend>
              <div className="chips">
                {t.kindList.map((k, i) => (
                  <label className="chip" key={i}>
                    <input type="checkbox" id={`k${i}`} checked={f.kinds.includes(i)} onChange={() => toggle(i)} />
                    <span>{k}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="two">
              <div><label htmlFor="bg">{t.budget}</label>
                <select id="bg" value={f.budget} onChange={e => setF(s => ({ ...s, budget: +e.target.value }))}>
                  {t.budgets.map((b, i) => <option key={i} value={i}>{b}</option>)}
                </select>
              </div>
              <div><label htmlFor="tl">{t.when}</label>
                <select id="tl" value={f.when} onChange={e => setF(s => ({ ...s, when: +e.target.value }))}>
                  {t.whens.map((w, i) => <option key={i} value={i}>{w}</option>)}
                </select>
              </div>
            </div>
            <div><label htmlFor="ds">{t.desc}</label><textarea id="ds" placeholder={t.descPh} value={f.desc} onChange={set('desc')} /></div>
            <p className="err" role="alert">{err}</p>
            <div className="acts-row">
              <button className="btn pri" type="submit">{t.submit}</button>
              <button className="btn ghost" type="reset">{t.reset}</button>
            </div>
          </form>
          <div className={`out${msg ? ' on' : ''}`} id="out" aria-live="polite">
            <pre id="txt">{msg}</pre>
            <div className="acts-row">
              <button className="btn pri" type="button" onClick={copy}>{copyLabel ?? t.copy}</button>
              <a className="btn ghost" href={mailto}>{t.openMail}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
