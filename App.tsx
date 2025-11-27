import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Collection } from './components/Collection';
import { CaseStudies } from './components/CaseStudies';
import { Featured } from './components/Featured';
import { Footer } from './components/Footer';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { ChatBot } from './components/ChatBot';

function App() {
  return (
    <div className="min-h-screen bg-[#EBEAE5] text-wood-dark antialiased">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Collection />
        <CaseStudies />
        <Featured />
        <Contact />
      </main>
      <Footer />
      <ChatBot />
    </div>
  );
}

export default App;