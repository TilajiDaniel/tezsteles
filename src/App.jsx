import { Routes, Route, NavLink } from "react-router-dom"
import { Kommentek } from "./pages/Kommentek"
import  {EgyItem}  from "./pages/Egykomment"
import { UjKomment } from "./pages/UjKomment"

import './App.css'

export const App = () => {

  return (
    <>
    <nav className="navbar navbar-expand-sm navbar-light bg-light">
       <div className="container-fluid">
    <NavLink className="navbar-brand" to="/">Menü</NavLink>

    {/* Hamburger gomb */}
    <button 
      className="navbar-toggler" 
      type="button" 
      data-bs-toggle="collapse" 
      data-bs-target="#navbarNav" 
      aria-controls="navbarNav" 
      aria-expanded="false" 
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>
      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav">
        <li className="nav-item">
            <NavLink to={'/'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-safe2"></i>Kommentek</span>
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to={'/EgyKomment'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-pencil-square"></i>Egy Item</span>
            </NavLink>
          </li>
             <li className="nav-item">
            <NavLink to={'/ujkomment'} className={({isActive}) => 
            "nav-link" + (isActive ? " active" : "")}>
            <span className="nav-link"><i className="bi bi-pencil-square"></i>ujkomment</span>
            </NavLink>
          </li>
        </ul>
      </div>
      </div>
    </nav>
      <Routes>
          <Route path="/" element={<Kommentek />} />
          <Route path="/ujkomment" element={<UjKomment />} />
          <Route path="/EgyKomment" element={<EgyItem />} />
          <Route path="*" element={<h2>404 - Nincs ilyen oldal!</h2>} />
        </Routes>
    </>
  )
}

export default App
