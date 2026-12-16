import { useEffect, useState, type ReactNode } from 'react'
import './PageTransition.css'

export default function PageTransition({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<'enter' | 'reveal' | 'done'>('enter')

  useEffect(() => {
    const t1 = requestAnimationFrame(() => {
      setPhase('reveal')
    })
    const t2 = setTimeout(() => setPhase('done'), 900)
    return () => {
      cancelAnimationFrame(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <>
      {phase !== 'done' && (
        <div className={`page-transition ${phase}`}>
          <div className="pt-panel pt-left" />
          <div className="pt-panel pt-right" />
        </div>
      )}
      <div className={`page-content ${phase === 'enter' ? 'page-hidden' : 'page-visible'}`}>
        {children}
      </div>
    </>
  )
}
