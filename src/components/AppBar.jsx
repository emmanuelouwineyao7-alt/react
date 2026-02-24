import React from 'react'
import { Link } from 'react-router-dom'

const AppBar = () => {
  return (
    <nav className="appbar">
      <div className="appbar-inner">
        <h2 className="brand">Livraison Express</h2>
        <div className="nav-links" role="navigation" aria-label="Main navigation">
          <Link to="/">Accueil</Link>
          <Link to="/livraison">Demander une Livraison</Link>
          <Link to="/services">Services</Link>
          <Link to="/Contact">Contact</Link>
        </div>
      </div>
    </nav>
  )

    
}
export default AppBar;