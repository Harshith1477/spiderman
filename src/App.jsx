import React from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Sequence from './components/Sequence';
import Powers from './components/Powers';
import Reviews from './components/Reviews';
import Banner from './components/Banner';
import FooterVideo from './components/FooterVideo';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-spidey-dark min-h-screen text-white font-inter">
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Sequence />
        <Powers />
        <Reviews />
        <Banner />
      </main>
      <FooterVideo />
      <Footer />
    </div>
  );
}

export default App;
