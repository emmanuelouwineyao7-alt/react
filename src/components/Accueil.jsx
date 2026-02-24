import React from 'react'
import { Link } from 'react-router-dom'
import './accueil.css'

const Accueil = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Livraison rapide, à tout moment</h1>
          <p>Faites livrer vos colis rapidement, où que vous soyez.</p>
          
        <Link to="/livraison" className="btn-link">Demander une livraison</Link>
          
        </div>
        <div className="hero-image">
          <img src="/images/image.png" alt="Livreur en scooter" />
        </div>
      </section>
    </>
  );
}
export default Accueil;