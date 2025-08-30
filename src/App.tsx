import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Impact from './components/Impact';
import Advantages from './components/Advantages';
import Plans from './components/Plans';
import HowToContract from './components/HowToContract';
import SpeedTest from './components/SpeedTest';
import Coverage from './components/Coverage';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Impact />
      <Advantages />
      <Plans />
      <HowToContract />
      <SpeedTest />
      <Coverage />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;