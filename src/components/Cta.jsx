import { AnimatePresence, motion } from 'framer-motion'

const spring = { type: 'spring', bounce: 0, duration: 0.4 }

export default function Cta({ open, onContact, onResume }) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="cta-dock"
          initial={reduced ? { opacity: 0 } : { y: 24, opacity: 0 }}
          animate={reduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
          exit={reduced ? { opacity: 0 } : { y: 24, opacity: 0 }}
          transition={spring}
        >
          <div className="cta-bar" role="region" aria-label="Hello">
            <p className="cta-copy">Hello</p>
            <div className="cta-actions">
              <button type="button" className="cta-secondary" onClick={onResume}>
                Résumé
              </button>
              <button type="button" className="cta-primary" onClick={onContact}>
                Email
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
