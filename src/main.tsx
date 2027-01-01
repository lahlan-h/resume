import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// The shared styles come before the app so that every page's own stylesheet loads after them and wins a tie.
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/print.css'
import { App } from './App'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('index.html is missing the #root element')

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
