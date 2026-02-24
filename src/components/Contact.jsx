import React from 'react'
import { Link } from 'react-router-dom'
import './cont.css'
const Contact = () => {
  return (
    <div className="contact-container">
    <h2>Formulaire de contact</h2>
    <form action="#" method="post">
      <label for="name">Nom</label>
      <input type="text" id="name" name="name" placeholder="Votre nom" required />

      <label for="email">Email</label>
      <input type="email" id="email" name="email" placeholder="Votre email" required />

      <label for="message">Message</label>
      <textarea id="message" name="message" placeholder="Votre message..." required></textarea>

      <button type="submit">Envoyer</button>
    </form>

    <div className="info">
      <p>📞 Téléphone : +228 90 00 00 00</p>
      <p>📍 Adresse : Kara, Togo</p>
      <p>✉️ Email : contact@livraison-express.com</p>
    </div>
  </div>
  )

    
}
export default Contact;