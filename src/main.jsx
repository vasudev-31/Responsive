import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import New2 from './New2'
import { New1 } from './New1.jsx'
import New3 from './New3'

createRoot(document.getElementById('root')).render(
  <>
  <New1/>
  <New2/>
  <New3/>

  </>
)
