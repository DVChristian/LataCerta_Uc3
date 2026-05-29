import { useState } from 'react'
import './styles/globals.css'
import './App.css'
import { Header } from './components/Cabecalho/Header'
import { Hero } from './components/Destaque/Hero'
import { Features } from './components/Funcionalidades/Features'
import { HowItWorks } from './components/ComoFunciona/HowItWorks'
import { Transform } from './components/Transformar/Transform'
import { WhyUse } from './components/PorqueUsar/WhyUse'
import { AboutUs } from './components/SobreNos/AboutUs'
import { Footer } from './components/Rodape/Footer'
import { Map } from './components/Mapa/Map'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app">
      {currentPage === 'home' ? (
        <>
          <Header onMapClick={() => setCurrentPage('map')} onHomeClick={() => setCurrentPage('home')} isMapPage={false} />
          <Hero onMapClick={() => setCurrentPage('map')} />
          <Features />
          <HowItWorks />
          <Transform />
          <WhyUse />
          <AboutUs />
          <Footer />
        </>
      ) : (
        <>
          <Header onMapClick={() => setCurrentPage('map')} onHomeClick={() => setCurrentPage('home')} isMapPage={true} />
          <Map />
        </>
      )}
    </div>
  )
}

export default App
