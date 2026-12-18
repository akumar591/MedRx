import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/bootstrap-grid.min.css";
import "./styles/bootstrap-icons-subset.css";
import "./index.css";
import "./styles/button.css";
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
