import { useEffect, useRef, useState } from 'react'
import { Download, X } from 'lucide-react'

export default function ResumePreview({ open, onClose, profile }) {
  const dialog = useRef(null)
  const [language, setLanguage] = useState('en')
  const french = language === 'fr'
  const pdf = french ? profile.resumeFr : profile.resume
  const preview = french ? '/resume-preview-fr.webp' : '/resume-preview-en.webp'

  useEffect(() => {
    const node = dialog.current
    if (!open || !node) return undefined

    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    node.showModal()
    document.body.style.overflow = 'hidden'
    node.querySelector('.resume-close')?.focus()

    return () => {
      if (node.open) node.close()
      document.body.style.overflow = previousOverflow
      previousFocus?.focus?.()
    }
  }, [open])

  return (
    <dialog
      ref={dialog}
      className="resume-dialog"
      aria-labelledby="resume-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="resume-toolbar">
        <div className="resume-heading">
          <h2 id="resume-title">{french ? 'CV' : 'Résumé'}</h2>
          <p>{profile.name} · {french ? 'Version française' : 'English version'}</p>
        </div>
        <div className="resume-actions">
          <div className="resume-languages" role="group" aria-label={french ? 'Langue du CV' : 'Résumé language'}>
            <button
              type="button"
              className={`resume-language${!french ? ' is-active' : ''}`}
              aria-pressed={!french}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`resume-language${french ? ' is-active' : ''}`}
              aria-pressed={french}
              onClick={() => setLanguage('fr')}
            >
              FR
            </button>
          </div>
          <a
            className="resume-download"
            href={pdf}
            download={french ? 'Mohamed_Amakrane_CV_FR.pdf' : 'Mohamed_Amakrane_Resume.pdf'}
            aria-label={french ? 'Télécharger le CV en français' : 'Download the English résumé'}
          >
            <Download size={16} aria-hidden="true" />
            <span>{french ? 'Télécharger' : 'Download'}</span>
          </a>
          <button
            type="button"
            className="resume-close"
            aria-label={french ? 'Fermer l’aperçu du CV' : 'Close résumé preview'}
            onClick={onClose}
          >
            <X size={19} aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="resume-document">
        <img
          key={preview}
          className="resume-page"
          src={preview}
          alt={french ? 'Aperçu du CV en français de Mohamed Amakrane' : 'Preview of Mohamed Amakrane’s English résumé'}
        />
      </div>
    </dialog>
  )
}
