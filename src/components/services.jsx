import React, {useEffect, useState} from 'react'
import api from '../assets/api/axios'
import { Link } from 'react-router-dom'
import './service.css'

const Services = () => {
  const[services, setServices] = useState([])
  useEffect(() => {
     api.get('/services').then(response => {
      console.log(response)
      setServices(response.data)
     })
  }, []);
  
  return (
    <div className="services">
      <h2>Nos services</h2>
      <p className="services-intro">Découvrez les services pensés par nous pour vous satisfaire.</p>
      <div className="services-grid">
      {
        services.map((Services) =>
        {
            return <Link to={"/Services/" + Services.id} >
                <article className="service-card">
              <div className="service-icon" aria-hidden>
                <h3>{Services.name}</h3>
              </div>
              <div className="service-body">
              
                  <p>{Services.description}</p>
                  
                </div>
              </article>
                    </Link>
        })
    
      }
        </div>

      <div className="services-cta">
        <Link to="/livraison" className="btn-link">Demander une livraison</Link>
      </div>
    </div>
  )
}

export default Services