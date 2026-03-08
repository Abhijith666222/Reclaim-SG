import { useMemo } from 'react'

const DOT_COUNT = 280
const TWINKLE_DURATION = 3

export function StarfieldBackground({ className = '', particleColor = '#94A3B8', density = 'normal' }) {
  const count = density === 'dense' ? 450 : DOT_COUNT
  const dots = useMemo(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: 0.4 + Math.random() * 1.4,
      delay: Math.random() * 6,
      duration: 10 + Math.random() * 6,
      drift: i % 2 === 0 ? 'drift' : 'drift-slow',
    }))
  }, [count])

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {dots.map((d) => (
        <span
          key={d.id}
          className={`absolute rounded-full ${d.drift === 'drift-slow' ? 'animate-star-drift-slow' : 'animate-star-drift'}`}
          style={{
            left: `${d.left}%`,
            top: `${d.top}%`,
            width: d.size,
            height: d.size,
            backgroundColor: particleColor,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
          }}
        />
      ))}
    </div>
  )
}
