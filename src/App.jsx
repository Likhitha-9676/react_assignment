import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import Footer from './components/Footer';
import './App.css'; // Optional if you have app-specific styles, otherwise we rely on index.css

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <Footer />
    </div>
  );
}

export default App;
