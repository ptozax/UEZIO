import { useEffect, useRef, useState } from 'react'

// Hero picture: four stations on one route, a token travelling from brief to launch.
const ICONS = [
  (x, y) => (
    <g>
      <rect x={x} y={y} width="34" height="42" rx="4" fill="#fff" />
      <path d={`M${x + 7} ${y + 12}h20M${x + 7} ${y + 20}h20M${x + 7} ${y + 28}h12`} stroke="#0b1f4b" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
  (x, y) => (
    <g>
      <rect x={x} y={y} width="46" height="34" rx="4" fill="none" stroke="#8fd3ff" strokeWidth="3" />
      <rect x={x + 6} y={y + 7} width="14" height="20" rx="2" fill="#8fd3ff" />
      <path d={`M${x + 25} ${y + 10}h15M${x + 25} ${y + 17}h15M${x + 25} ${y + 24}h9`} stroke="#8fd3ff" strokeWidth="2.6" strokeLinecap="round" />
    </g>
  ),
  (x, y) => (
    <g>
      <path d={`M${x + 12} ${y + 6}l-12 12 12 12M${x + 38} ${y + 6}l12 12-12 12`} stroke="#8fd3ff" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x + 30} ${y + 2}l-10 32`} stroke="#e0115f" strokeWidth="3.4" strokeLinecap="round" />
    </g>
  ),
  (x, y) => (
    <g>
      <path d={`M${x + 20} ${y}c10 6 14 16 12 28h-16c-2-12 2-22 4-28Z`} fill="#fff" />
      <circle cx={x + 24} cy={y + 14} r="4" fill="#e0115f" />
      <path d={`M${x + 16} ${y + 30}l-6 10M${x + 32} ${y + 30}l6 10`} stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </g>
  ),
]

export default function Pipeline({ stations, label }) {
  const box = useRef(null)
  const tok = useRef(null)
  const [size, setSize] = useState({ W: 0, H: 0 })

  useEffect(() => {
    const el = box.current
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth, H: el.clientHeight }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { W, H } = size
  const n = stations.length
  const narrow = W < 560
  const m = narrow ? 16 : 40
  const y = H * 0.52
  const gap = (W - 2 * m) / n
  const bw = Math.min(gap - (narrow ? 10 : 28), 230)
  const bh = narrow ? Math.min(H * 0.5, 150) : Math.min(H * 0.56, 190)
  const tokY = y - bh / 2 - (narrow ? 18 : 28)
  const tokA = m + gap / 2
  const tokB = m + gap * (n - 0.5)

  useEffect(() => {
    if (!W) return
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    const t0 = performance.now()
    let raf
    const tick = now => {
      const p = still ? 1 : ((now - t0) / 7000) % 1
      const e = p < 0.5 ? 2 * p * p : 1 - ((-2 * p + 2) ** 2) / 2
      tok.current?.setAttribute('transform', `translate(${tokA + (tokB - tokA) * e} ${tokY})`)
      if (!still) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [W, H, tokA, tokB, tokY])

  return (
    <div className="fig" ref={box}>
      {W > 0 && (
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
          <defs>
            <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b3a80" /><stop offset="1" stopColor="#11285e" /></linearGradient>
            <linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0337a" /><stop offset="1" stopColor="#c50e52" /></linearGradient>
          </defs>
          <path d={`M0 ${y}H${W}`} stroke="#1d3577" strokeWidth={narrow ? 10 : 16} strokeLinecap="round" />
          <path d={`M${m} ${y}H${W - m}`} stroke="#8fd3ff" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" fill="none" />
          {stations.map(([name, sub], i) => {
            const cx = m + gap * i + gap / 2
            const x = cx - bw / 2
            const top = y - bh / 2
            const last = i === n - 1
            const ty = top + bh - (narrow ? 18 : 46)
            const fs = narrow ? Math.max(12, Math.min(15, bw / 5.2)) : 20
            return (
              <g key={i}>
                <rect x={x + 6} y={top + 10} width={bw} height={bh} rx="16" fill="#061433" opacity=".55" />
                <rect x={x} y={top} width={bw} height={bh} rx="16" fill={`url(#${last ? 'gm' : 'gb'})`} stroke={last ? '#ff5c9a' : '#2a4ea6'} />
                <rect x={x + 1} y={top + 1} width={bw - 2} height="6" rx="3" fill="#fff" opacity=".14" />
                {!narrow && ICONS[i % ICONS.length](x + 18, top + 20)}
                <text x={narrow ? cx : x + 18} y={narrow ? top + bh / 2 + 5 : ty} textAnchor={narrow ? 'middle' : 'start'} fill="#fff" fontSize={fs} fontWeight="700">
                  {name}
                </text>
                {!narrow && <text x={x + 18} y={ty + 24} fill={last ? '#ffe1ec' : '#a9b8e6'} fontSize="14">{sub}</text>}
                <circle cx={cx} cy={top - 1} r={narrow ? 5 : 7} fill={last ? '#e0115f' : '#8fd3ff'} stroke="#0b1f4b" strokeWidth="3" />
              </g>
            )
          })}
          <g ref={tok} transform={`translate(${tokA} ${tokY})`}>
            <circle r={(narrow ? 7 : 11) + 6} fill="#e0115f" opacity=".25" />
            <circle r={narrow ? 7 : 11} fill="#e0115f" stroke="#fff" strokeWidth="3" />
          </g>
        </svg>
      )}
    </div>
  )
}
