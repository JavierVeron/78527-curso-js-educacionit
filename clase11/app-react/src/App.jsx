import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const productos = [
        {id:1, nombre:"Coca Cola", precio:3500}, 
        {id:2, nombre:"Pepsi", precio:3300},
        {id:3, nombre:"Mananos", precio:2500}
    ];

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1 className='educacionIT'>Educación IT</h1>
      <h3>Curso de JavaScript Avanzado</h3>
      <ul>
        {
          productos.map(item => (
            <li key={item.id}>{item.nombre} ${item.precio}</li>
          ))
        }
      </ul>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
