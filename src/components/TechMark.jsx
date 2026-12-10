import { MapPinned, Radio } from 'lucide-react'

export default function TechMark({ id, src, color, size = 20 }) {
  if (id === 'react') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke={color || '#61DAFB'} strokeWidth="1.2">
          <ellipse cx="12" cy="12" rx="10" ry="3.9" />
          <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
        </g>
        <circle cx="12" cy="12" r="1.7" fill={color || '#61DAFB'} />
      </svg>
    )
  }

  if (id === 'nextjs') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill={color || 'currentColor'} d="M18.665 21.978A11.94 11.94 0 0 1 12 24C5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251zm-3.332-8.533l1.6 2.061V7.2h-1.6z" />
      </svg>
    )
  }

  if (id === 'vue') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill={color || '#4FC08D'} d="M24 1.61h-9.94L12 5.16 9.94 1.61H0l12 20.78z" />
        <path fill="#35495E" d="M12 14.08 5.16 2.23h4.43L12 6.41l2.41-4.18h4.43z" />
      </svg>
    )
  }

  if (id === 'angular') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill={color || '#DD0031'} d="M16.712 17.711H7.288l-1.204 2.916L12 24l5.916-3.373zM14.692 0l7.832 16.855.814-12.856zM9.308 0 .662 3.999l.814 12.856zm-.405 13.93h6.198L12 6.396z" />
      </svg>
    )
  }

  if (id === 'python') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill="#3776AB" d="M12 1C7.5 1 7 3 7 5v3h7v2H5c-2.5 0-4 1.8-4 5s1.5 5 4 5h3v-4c0-2.5 1.6-4 4-4h5c2.5 0 4-1.7 4-4V5c0-2.5-2.4-4-9-4z" />
        <path fill="#FFD43B" d="M12 23c4.5 0 5-2 5-4v-3h-7v-2h9c2.5 0 4-1.8 4-5s-1.5-5-4-5h-3v4c0 2.5-1.6 4-4 4H7c-2.5 0-4 1.7-4 4v3c0 2.5 2.4 4 9 4z" />
        <circle cx="10" cy="4.5" r="1" fill="#fff" />
        <circle cx="14" cy="19.5" r="1" fill="#fff" />
      </svg>
    )
  }

  if (id === 'aws') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <text x="2" y="14" fill={color || '#232F3E'} fontFamily="Arial, sans-serif" fontSize="10" fontWeight="700">aws</text>
        <path d="M4 18c5 3 11 3 16 0" fill="none" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    )
  }

  if (id === 'openai') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill={color || 'currentColor'} d="M22.282 9.821a6 6 0 0 0-.516-4.91a6.05 6.05 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a6 6 0 0 0-3.998 2.9a6.05 6.05 0 0 0 .743 7.097a5.98 5.98 0 0 0 .51 4.911a6.05 6.05 0 0 0 6.515 2.9A6 6 0 0 0 13.26 24a6.06 6.06 0 0 0 5.772-4.206a6 6 0 0 0 3.997-2.9a6.06 6.06 0 0 0-.747-7.073M13.26 22.43a4.48 4.48 0 0 1-2.876-1.04l.141-.081l4.779-2.758a.8.8 0 0 0 .392-.681v-6.737l2.02 1.168a.07.07 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494M3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085l4.783 2.759a.77.77 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646M2.34 7.896a4.5 4.5 0 0 1 2.366-1.973V11.6a.77.77 0 0 0 .388.677l5.815 3.354l-2.02 1.168a.08.08 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.08.08 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667m2.01-3.023l-.141-.085l-4.774-2.782a.78.78 0 0 0-.785 0L9.409 9.23V6.897a.07.07 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.8.8 0 0 0-.393.681zm1.097-2.365l2.602-1.5l2.607 1.5v2.999l-2.597 1.5l-2.607-1.5Z" />
      </svg>
    )
  }

  if (id === 'mcp') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill={color || 'currentColor'} d="M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18a.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0a2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18a.835.835 0 0 0 1.18 0l.1-.098l7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0a.835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902a4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18a.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0a2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18a.84.84 0 0 0-.59-.245" />
      </svg>
    )
  }

  if (id === 'langgraph') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill={color || 'currentColor'} d="M5 19H10A5 5 0 115 14ZM19 14A5 5 0 1114 19H19ZM10 5A5 5 0 105 10V5ZM19 5V10A5 5 0 1014 5Z" />
      </svg>
    )
  }

  if (id === 'stripe') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <path fill={color || '#635BFF'} d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409c0-.831.683-1.305 1.901-1.305c2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0C9.667 0 7.589.654 6.104 1.872C4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219c2.585.92 3.445 1.574 3.445 2.583c0 .98-.84 1.545-2.354 1.545c-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813c1.664-1.305 2.525-3.236 2.525-5.732c0-4.128-2.524-5.851-6.594-7.305z" />
      </svg>
    )
  }

  if (id === 'maps') return <MapPinned size={size} color={color || '#4285F4'} strokeWidth={2} aria-hidden="true" />
  if (id === 'stream') return <Radio size={size} color={color || '#005FFF'} strokeWidth={2} aria-hidden="true" />

  return src ? <img src={src} alt="" width={size} height={size} /> : null
}
