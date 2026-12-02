import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { EditorialLanding } from './EditorialLanding'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EditorialLanding />
  </StrictMode>,
)
