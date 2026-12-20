import '@fontsource-variable/golos-text'
import './styles/global.scss'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'

const root = document.getElementById('root')
if (!root) throw new Error('В index.html нет элемента #root')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
