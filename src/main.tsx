import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import ShoppingCart from './State.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    <ShoppingCart />
  </StrictMode>,
)
