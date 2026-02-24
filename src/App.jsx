import { useState } from 'react'
import React from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppBar from  './components/AppBar'
import Accueil from './components/Accueil.jsx'
import Services from './components/services.jsx'
import Contact from './components/Contact.jsx'
import Livraison from './components/livraison.jsx'
import ServicesDetails from './components/ServicesDetails.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <AppBar></AppBar>
        <Routes>
          <Route path="/" element={<Accueil/>} />
          <Route path="/livraison" element={<Livraison/>}/>
          <Route path="/services" element={<Services/>} />
          <Route path="/Contact" element={<Contact/>} />
          <Route path='/services/:id' element={<ServicesDetails/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
