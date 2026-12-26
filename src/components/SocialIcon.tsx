type Kind = 'phone' | 'wa' | 'mail' | 'ig' | 'fb' | 'yt'

export function SocialIcon({ kind, className = 'size-5' }: { kind: Kind; className?: string }) {
  const p = { viewBox: '0 0 24 24', 'aria-hidden': true, className }
  switch (kind) {
    case 'phone':
      return <svg {...p}><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor" /></svg>
    case 'wa':
      return <svg {...p}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /><path d="M8.5 7.5c.3-.5.6-.5 1-.5.3 0 .5 0 .7.6l.7 1.6c.1.3 0 .5-.2.8l-.5.6c.6 1.2 1.6 2.2 2.8 2.8l.6-.5c.3-.2.5-.3.8-.2l1.6.7c.6.2.6.4.6.7 0 .4 0 .7-.5 1-.7.6-1.9.8-3.4.1a10 10 0 0 1-4.6-4.6c-.7-1.5-.5-2.7.1-3.4z" fill="currentColor" /></svg>
    case 'mail':
      return <svg {...p}><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M3.5 6.5l8.5 6.5 8.5-6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
    case 'ig':
      return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" /></svg>
    case 'fb':
      return <svg {...p}><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4A21 21 0 0 0 14.3 4c-2.3 0-3.8 1.4-3.8 4v2.5H8v3h2.5V21z" fill="currentColor" /></svg>
    case 'yt':
      return <svg {...p}><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></svg>
  }
}

export function FoxLogo({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M4 6l7 6 5-3 5 3 7-6-2 14-10 8-10-8z" fill="#e8553d" />
      <path d="M11 12l5 6 5-6-5-3z" fill="#f5efe6" />
      <circle cx="16" cy="21" r="1.6" fill="#0f0c0d" />
    </svg>
  )
}
