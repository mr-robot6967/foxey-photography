import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { developPhotos } from './lib/camera'

const root = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
// after the page is live, photos not yet seen go soft and pull into focus as they arrive
requestAnimationFrame(() => setTimeout(developPhotos, 0))
