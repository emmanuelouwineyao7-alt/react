import React from "react"
import { useParams } from "react-router-dom"
import './servdetail.css'

const ServicesDetails = () => {
    const SERVICES = [
    { id: 1, 
      name: 'Services de base',
      description: 'Ce service est composé de 3 type de livraison : les Livraisons standard, les Livraisons express et les Livraisons programmée.',
      type: "- Livraison standard : acheminement des colis ou repas dans un délai normal (souvent 24–72h pour colis, ou quelques heures pour repas).",
      type1: "- Livraison express : service rapide, parfois en quelques heures ou le jour même.",
      type2: "- Livraison programmée : le client choisit une date et une heure précise."
      },

    { id: 2, 
      name: 'Services spécialisée', 
      description:"Ce service est composé de 4 type de livraison : les Livraisons de repas, les Livraisons de course et épicerie, les Livraisons programmée, les Livraisons de colis e-commerce et les Livraison de documents",
      type: "- Livraison de repas : partenariat avec restaurants, fast-foods, traiteurs.",
      type1: "- Courses et épicerie : livraison de produits alimentaires et ménagers depuis supermarchés.",
      type2: "- Livraison de colis e-commerce : transport des commandes en ligne vers les clients.",
      type3: "- Livraison de documents : service rapide pour papiers importants (contrats, dossiers)."
    },
    
  ];
  const { id } = useParams();  
  function recuperation(){
    const serviceTrouve = SERVICES.find (service => service.id == id)
    return serviceTrouve;
  }
  const service = recuperation();
  return (
    <div style={{ color: "white" }}>
        <h1>{id}</h1>
        <p>{service.name}</p>
        <p>{service.type}</p>
        <p>{service.type1}</p>
        <p>{service.type2}</p>
        <p>{service.type3}</p>
    </div>
  )



}
export default ServicesDetails