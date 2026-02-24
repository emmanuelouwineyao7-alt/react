import React, { useState, useEffect } from 'react'
import api from '../assets/api/axios'
import './livraison.css'

function Livraison () {
  const SERVICES = [
    {id: 1, name: 'Services de base'},
    {id: 2, name: 'Services spécialisé'}
  ];
  const LIVRAISONS = [
    {id: 1, name: 'Livraison standard'},
    {id: 2, name: 'Livraison express'},
    {id: 3, name: 'Livraison programmée'},
    {id: 4, name: 'Livraison de repas'},
    {id: 5, name: 'Courses et épicerie'},
    {id: 6, name: 'Livraison de colis e-commerce'},
    {id: 7, name: 'Livraison de Documents'}
  ];
  const PAIEMENTS = [
    {id: 1, nom: 'Espèces à la livraison'},
    {id: 2, nom:'Carte bancaire'},
    {id: 3, nom:'Mobile Money'}
  ]

  const [nomComplet, setNomComplet] = useState('');
  const [numero, setNumero] = useState('');
  const [email, setEmail] = useState('');
  const [adresseDeLivraison, setAdresseDeLivraison] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [livraisonId, setLivraisonId] = useState('');
  const [paiementId, setPaiementId] = useState('');
  const [commandes, setCommandes] = useState([]);

  useEffect(() => {
    api.get('/commandes').then(response => {
      setCommandes(response.data)
    })
  }, []);

  function ajouterCommande({nomComplet, numero, email, adresseDeLivraison, serviceId, livraisonId, paiementId}) {
    let commande = {
      id: Date.now(),
      date: Date.now().toString(),
      nomComplet,
      numero,
      email,
      adresseDeLivraison,
      statut: 'En attente',
      service: SERVICES.find(service => service.id === serviceId),
      livraison: LIVRAISONS.find(livraison => livraison.id === livraisonId),
      paiement: PAIEMENTS.find(paiement => paiement.id === paiementId)
    };

    setCommandes([commande, ...commandes]);
    console.log('Commande enregistrée :', commande);
  }

  function supprimer ({id}) {
    const commandesFiltres = commandes.filter (commande => commande.id !== id);
    setCommandes(commandesFiltres);
  }

  return (
    <>
      <div className="delivery-form">
        <h2>Demande de livraison</h2>

        <label htmlFor="name">Nom complet :</label>
        <input type="text" id="name" value={nomComplet} onChange={(e) => setNomComplet(e.target.value)} />

        <label htmlFor="phone">Numéro :</label>
        <input type="number" id="phone" value={numero} onChange={(e) => setNumero(e.target.value)} />

        <label htmlFor="email">Email :</label>
        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />

        <label htmlFor="address">Adresse de livraison :</label>
        <textarea id="address" value={adresseDeLivraison} onChange={(e) => setAdresseDeLivraison(e.target.value)} />

        <label htmlFor="service">Type de Services :</label>
        <select id="service" onChange={(e) => setServiceId(parseInt(e.target.value))} required>
          <option value="">-- Choisir un service --</option>
          {SERVICES.map(service => (
            <option key={service.id} value={service.id}>{service.name}</option>
          ))}
        </select>

        <label htmlFor="livraison">Type de Livraison :</label>
        <select id="livraison" onChange={(e) => setLivraisonId(parseInt(e.target.value))} required>
          <option value="">-- Choisir un type --</option>
          {LIVRAISONS.map(livraison => (
            <option key={livraison.id} value={livraison.id}>{livraison.name}</option>
          ))}
        </select>

        <label htmlFor="paiement">Mode de paiement :</label>
        <select id="paiement" onChange={(e) => setPaiementId(parseInt(e.target.value))} required>
          <option value="">-- Choisir un mode --</option>
          {PAIEMENTS.map(paiement => (
            <option key={paiement.id} value={paiement.id}>{paiement.nom}</option>
          ))}
        </select>

        <div className="btn">
          <button onClick={() => {
            if(!nomComplet || !numero || !email || !adresseDeLivraison || !serviceId || !livraisonId || !paiementId) {
              alert("Veuillez remplir tous les champs");
              return;
            }

            api.post('/commandes', {
              id: Date.now().toString(),
              date: Date.now(),
              nomComplet,
              numero,
              email,
              adresseDeLivraison,
              statut: "En attente",
              service: SERVICES.find(service => service.id === serviceId),
              livraison: LIVRAISONS.find(livraison => livraison.id === livraisonId),
              paiement: PAIEMENTS.find(paiement => paiement.id === paiementId),
            });

            ajouterCommande({nomComplet, numero, email, adresseDeLivraison, serviceId, livraisonId, paiementId});

            // reset form
            setNomComplet('');
            setNumero('');
            setEmail('');
            setAdresseDeLivraison('');
            setServiceId('');
            setLivraisonId('');
            setPaiementId('');
          }}>Livrer</button>
        </div>
      </div>

      <div className="history">
        <h2>Historique</h2>
        {commandes.length === 0 ? (
          <p>Aucune Livraison</p>
        ) : (
          commandes.map((commande) => (
            <div key={commande.id} className="commande-card">
              <p>{commande.nomComplet}</p>
              <p>{commande.service?.name || ''}</p>
              <p>{commande.statut}</p>
              <div>
                <button onClick={() => {
  api.patch('/commandes/' + commande.id, { statut: "Confirmée" })
    .then(response => {
      setCommandes(commandes.map(res => 
        res.id === commande.id ? { ...res, statut: "Confirmée" } : res
      ));
    })
}}>Confirmer</button>

<button onClick={() => {
  api.patch('/commandes/' + commande.id, { statut: "Annulée" })
    .then(response => {
      setCommandes(commandes.map(res => 
        res.id === commande.id ? { ...res, statut: "Annulée" } : res
      ));
    })
}}>Annuler</button>


                <button onClick={() => {
                  api.delete('/commandes/' + commande.id)
                    .then(() => {
                      supprimer({id: commande.id});
                    });
                }}>Supprimer</button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default Livraison
