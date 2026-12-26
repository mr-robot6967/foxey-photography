import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

/**
 * English, Telugu and Hindi. The English text is the key, so anything without a translation
 * simply stays in English. The prerendered page is always English; a saved choice is applied
 * after the page has loaded, so the server and browser never disagree.
 * What is sent to the studio on WhatsApp stays in English.
 */
export type Lang = 'en' | 'te' | 'hi'
export const LANGS: [Lang, string][] = [['en', 'English'], ['te', 'తెలుగు'], ['hi', 'हिन्दी']]
const KEY = 'foxey:lang'

type Dict = Record<string, string>


type T = (s: string, vars?: Record<string, string | number>) => string
const fill = (s: string, vars?: Record<string, string | number>) => (vars ? s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? '')) : s)
const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: T }>({ lang: 'en', setLang: () => {}, t: fill })

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')
  const [dict, setDict] = useState<Dict>({})
  // each language's text loads only when someone picks it
  useEffect(() => {
    if (lang === 'en') { setDict({}); return }
    let live = true
    ;(lang === 'te' ? import('./lang-te') : import('./lang-hi')).then(m => { if (live) setDict(m.default) })
    return () => { live = false }
  }, [lang])
  useEffect(() => {
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch { /* storage blocked */ }
    if (saved === 'te' || saved === 'hi') setLangState(saved)
  }, [])
  useEffect(() => { document.documentElement.lang = lang === 'en' ? 'en-IN' : `${lang}-IN` }, [lang])
  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch { /* storage blocked */ }
  }
  const t: T = (s, vars) => fill(dict[s] ?? s, vars)
  return <Ctx.Provider value={{ lang, setLang, t }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
export const useT = () => useContext(Ctx).t

/** A compact language picker: the phone's own picker on touch screens, a small dropdown elsewhere. */
export function LangSelect({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  return (
    <label className={`lang-select ${className}`}>
      <span className="sr-only">{t('Language')}</span>
      <select value={lang} onChange={e => setLang(e.target.value as Lang)}>
        {LANGS.map(([k, name]) => <option key={k} value={k} lang={k}>{name}</option>)}
      </select>
    </label>
  )
}
