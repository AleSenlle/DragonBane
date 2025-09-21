import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { CarretaProvider } from './context/CarretaContext'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CarretaProvider>
        <App />
      </CarretaProvider>
    </BrowserRouter>
  </React.StrictMode>,
)