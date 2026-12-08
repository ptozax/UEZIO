import { useEffect, useState } from 'react'
import { T, LANGS } from './i18n.js'
import Pipeline from './components/Pipeline.jsx'
import Brief from './components/Brief.jsx'
import {
  siTypescript, siReact, siNextdotjs, siVuedotjs, siFlutter, siNodedotjs, siPython, siFastapi, siLaravel,
  siPostgresql, siMysql, siRedis, siDocker, siNginx, siGooglecloud, siFirebase, siLine, siGithub,
} from 'simple-icons'

// Brand logos from simple-icons. Near-black logos follow the text colour so they stay visible in dark mode.
const STACK = [
  siTypescript, siReact, siNextdotjs, siVuedotjs, siFlutter, siNodedotjs, siPython, siFastapi, siLaravel,
  siPostgresql, siMysql, siRedis, siDocker, siNginx, siGooglecloud, siFirebase, siLine, siGithub,
]
const isDark = hex => {
  const n = parseInt(hex, 16)
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) < 40
}

const ICONS = {
  web: <><rect x="3" y="5" width="22" height="16" rx="2.5" stroke="#8fd3ff" strokeWidth="2.2" fill="none" /><path d="M3 10h22" stroke="#8fd3ff" strokeWidth="2.2" /><path d="M9 25h10" stroke="#e0115f" strokeWidth="2.6" strokeLinecap="round" /></>,
  mob: <><rect x="8" y="2.5" width="12" height="23" rx="3" stroke="#8fd3ff" strokeWidth="2.2" fill="none" /><circle cx="14" cy="21" r="1.6" fill="#e0115f" /></>,
  erp: <><rect x="3" y="4" width="9" height="9" rx="2" fill="#8fd3ff" /><rect x="16" y="4" width="9" height="9" rx="2" fill="none" stroke="#8fd3ff" strokeWidth="2.2" /><rect x="3" y="16" width="9" height="9" rx="2" fill="none" stroke="#8fd3ff" strokeWidth="2.2" /><rect x="16" y="16" width="9" height="9" rx="2" fill="#e0115f" /></>,
  bot: <><rect x="5" y="9" width="18" height="14" rx="4" stroke="#8fd3ff" strokeWidth="2.2" fill="none" /><circle cx="11" cy="16" r="2" fill="#e0115f" /><circle cx="17" cy="16" r="2" fill="#e0115f" /><path d="M14 4v5" stroke="#8fd3ff" strokeWidth="2.2" strokeLinecap="round" /></>,
  api: <><circle cx="7" cy="14" r="4" stroke="#8fd3ff" strokeWidth="2.2" fill="none" /><circle cx="21" cy="7" r="3.2" fill="#e0115f" /><circle cx="21" cy="21" r="3.2" fill="#8fd3ff" /><path d="M10.5 12.3 18 8.4M10.5 15.7 18 19.6" stroke="#8fd3ff" strokeWidth="2.2" /></>,
  fix: <><path d="M17 4a6 6 0 0 0-6.5 8L4 18.5 7.5 22 14 15.5A6 6 0 0 0 22 9l-3.6 3.6-3.5-.9-.9-3.5Z" stroke="#8fd3ff" strokeWidth="2.2" fill="none" strokeLinejoin="round" /><circle cx="7" cy="19" r="1.4" fill="#e0115f" /></>,
}

const LANG_KEY = 'euzio-lang'

function initialLang() {
  const q = new URLSearchParams(location.search).get('lang')
  if (LANGS.includes(q)) return q
  try {
    const s = localStorage.getItem(LANG_KEY)
    if (LANGS.includes(s)) return s
  } catch { /* storage unavailable */ }
  return (navigator.language || '').toLowerCase().startsWith('th') ? 'th' : 'en'
}

function Logo() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="#e0115f" />
      <path d="M9 9h14M9 16h10M9 23h14M9 9v14" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  )
}

function Head({ title, lead }) {
  return <div className="head"><h2>{title}</h2><p>{lead}</p></div>
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const [prefill, setPrefill] = useState('')
  const t = T[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem(LANG_KEY, lang) } catch { /* storage unavailable */ }
  }, [lang])

  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="logo" href="#top" aria-label={t.nav.home}><Logo />EUZIO</a>
          <nav aria-label={t.nav.menu}>
            <a href="#services">{t.nav.services}</a>
            <a href="#process">{t.nav.process}</a>
            <a href="#pricing">{t.nav.pricing}</a>
            <a href="#faq">{t.nav.faq}</a>
          </nav>
          <div className="right">
            <div className="lang" role="group" aria-label={t.nav.lang}>
              {LANGS.map(l => (
                <button key={l} type="button" aria-pressed={lang === l} lang={l} onClick={() => setLang(l)}>
                  {l === 'th' ? 'ไทย' : 'EN'}
                </button>
              ))}
            </div>
            <a className="btn pri" href="#brief">{t.nav.hire}</a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="band hero">
          <div className="wrap">
            <div className="top">
              <div>
                <h1>{t.hero.title}</h1>
                <p className="lead" style={{ marginTop: 16 }}>{t.hero.lead}</p>
                <div className="acts">
                  <a className="btn pri" href="#brief">{t.hero.cta}</a>
                  <a className="btn ghost" href="#pricing">{t.hero.cta2}</a>
                </div>
              </div>
              <div className="facts">
                {t.hero.facts.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}
              </div>
            </div>
            <Pipeline stations={t.hero.pipe} label={t.hero.pipeLabel} />
          </div>
        </section>

        <section className="band" id="services">
          <div className="wrap">
            <Head {...t.services} />
            <div className="svc">
              {t.services.items.map(s => (
                <article className="card" key={s.i}>
                  <div className="ic"><svg viewBox="0 0 28 28" aria-hidden="true">{ICONS[s.i]}</svg></div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <ul>{s.l.map(x => <li key={x}>{x}</li>)}</ul>
                  <div className="tags">{s.g.map(x => <span key={x}>{x}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band proc" id="process">
          <div className="wrap">
            <Head {...t.process} />
            <ol className="steps">
              {t.process.steps.map(([h, p, s]) => <li key={h}><h3>{h}</h3><p>{p}</p><small>{s}</small></li>)}
            </ol>
          </div>
        </section>

        <section className="band" id="pricing">
          <div className="wrap">
            <Head {...t.pricing} />
            <div className="plans">
              {t.pricing.plans.map(p => (
                <div className={`plan${p.hot ? ' hot' : ''}`} key={p.n}>
                  {p.hot && <span className="badge">{t.pricing.popular}</span>}
                  <h3>{p.n}</h3>
                  <div className="price">{p.p} <small>{p.u}</small></div>
                  <p>{p.d}</p>
                  <ul>{p.l.map(x => <li key={x}>{x}</li>)}</ul>
                  <a className={`btn ${p.hot ? 'pri' : 'ghost'}`} href="#brief" onClick={() => setPrefill(t.pricing.interested(p.n))}>{t.pricing.quote}</a>
                </div>
              ))}
            </div>
            <p className="note">{t.pricing.note}</p>
          </div>
        </section>

        <section className="band proc">
          <div className="wrap">
            <Head {...t.stack} />
            <div className="marquee">
              {/* The list is drawn twice so the loop is seamless; the copy is hidden from screen readers. */}
              <div className="track">
                {[0, 1].map(copy => (
                  <ul className="logos" key={copy} aria-hidden={copy === 1 || undefined}>
                    {STACK.map(i => (
                      <li key={i.slug}>
                        <svg viewBox="0 0 24 24" aria-hidden="true" fill={isDark(i.hex) ? 'currentColor' : `#${i.hex}`}><path d={i.path} /></svg>
                        <span>{i.title}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Brief t={t.brief} prefill={prefill} />

        <section className="band" id="faq">
          <div className="wrap faq">
            <div>
              <h2>{t.faq.title}</h2>
              <p className="note" style={{ fontSize: 16 }}>{t.faq.lead}</p>
            </div>
            <div>
              {t.faq.items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="band" style={{ paddingBlock: 28 }}>
        <div className="wrap">
          <a className="logo" href="#top">EUZIO</a>
          <span>{t.footer.tag}</span>
          <span>© {new Date().getFullYear()} EUZIO</span>
        </div>
      </footer>
    </>
  )
}
