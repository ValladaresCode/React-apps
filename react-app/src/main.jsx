import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import { Saludo } from './components/Saludo.jsx'
import { Padre } from './components/Padre.jsx'
import { Contador } from './components/Contador.jsx'
import { Efecto } from './components/Efecto.jsx'
import Game from './components/Totito.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <h1>BIENVENIDOS A REACT</h1>
    <Saludo nombre={"Roger"} apellido={"Valladares"} edad={17}/>


    <Padre />

    <Contador />

    <Efecto />

    <Game />
    
  </StrictMode>,
)
