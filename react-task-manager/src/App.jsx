import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import HeaderLogo from './assets/header-logo.png'
import './components/Header.css'
import  Animal from './components/Animal.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="header">
    <img className="header__logo" src={HeaderLogo} alt="Logo de la aplicacion" />
  <h1 className="header__title">¡Hola, Vite!</h1>
  <p>Esta es una aplicación de React creada con Vite.</p>
    </div>
  )
}


export default App
