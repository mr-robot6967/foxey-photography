import { StrictMode } from 'react'
import { prerenderToNodeStream } from 'react-dom/static'
import App from './App'

/** Used by scripts/prerender.mjs so the finished page already contains its text and first photo. */
export async function render() {
  const { prelude } = await prerenderToNodeStream(<StrictMode><App /></StrictMode>, {
    // keep the whole page inline, so it needs no inline scripts and the strict security headers can stay on
    progressiveChunkSize: Number.MAX_SAFE_INTEGER,
  })
  let html = ''
  for await (const chunk of prelude) html += chunk
  return html
}
