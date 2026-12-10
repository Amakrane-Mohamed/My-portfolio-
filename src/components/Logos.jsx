import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../lib/gsap'
import TechMark from './TechMark'

function Set({ hidden, items }) {
  const row = items
  return (
    <div className="logos-set" aria-hidden={hidden || undefined}>
      {row.map((item, i) => (
        <div className={`logo-item${item.invert ? ' logo-invert' : ''}`} key={`${item.id}-${i}`} style={{ '--brand': item.color }}>
          <span className="logo-mark" aria-hidden>
            <TechMark id={item.id} src={item.src} color={item.color} size={22} />
          </span>
          <span className="logo-name">{item.name}</span>
        </div>
      ))}
    </div>
  )
}

export default function Logos({ items }) {
  const wrap = useRef(null)
  const track = useRef(null)

  useGSAP(
    () => {
      const el = track.current
      const node = wrap.current
      if (!el || !node) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      const tween = gsap.to(el, {
        xPercent: -50,
        duration: 28,
        ease: 'none',
        repeat: -1,
      })

      const pause = () => tween.pause()
      const play = () => tween.play()
      node.addEventListener('pointerenter', pause)
      node.addEventListener('pointerleave', play)
      return () => {
        node.removeEventListener('pointerenter', pause)
        node.removeEventListener('pointerleave', play)
      }
    },
    { scope: wrap },
  )

  return (
    <div className="card logos" aria-label="Tools">
      <div className="logos-marquee" ref={wrap}>
        <div className="logos-track" ref={track}>
          <Set items={items} />
          <Set items={items} hidden />
        </div>
      </div>
    </div>
  )
}
