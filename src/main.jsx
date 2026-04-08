import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from './Component/Ui/sonner.jsx'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster />
    <App />
  </StrictMode>,
)
