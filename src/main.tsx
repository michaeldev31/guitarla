import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.js'

import './index.css'

//en mi caso no me leia el archivo css desde main.tsx ,asi que agregue el archivo global.d.ts


//lo que se agrego es el >!<
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
1
