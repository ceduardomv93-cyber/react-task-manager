import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Animal from './components/Animal.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Animal selectedAnimal="dog" />
  </StrictMode>,
)
