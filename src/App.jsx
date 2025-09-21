import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header/Header'
import Home from './pages/Home/Home'
import Herreria from './pages/Herreria/Herreria'
import Alquimista from './pages/Alquimista/Alquimista'
import Abarrotes from './pages/Abarrotes/Abarrotes'
import './App.css'

function App() {
  const location = useLocation();  
  const showHeader = location.pathname !== '/'; // Mostrar header solo si NO estamos en la página home ("/")

  return (
    <div className="app">
      {showHeader && <Header showHeader={showHeader} />}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/herreria" element={<Herreria />} />
          <Route path="/alquimista" element={<Alquimista />} />
          <Route path="/abarrotes" element={<Abarrotes />} />
        </Routes>
      </main>
    </div>
  )
}

export default App;
