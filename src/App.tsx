import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import BookingPopup from './components/BookingPopup';

function App() {
  const [isBookingPopupOpen, setIsBookingPopupOpen] = useState(false);

  const openBookingPopup = () => setIsBookingPopupOpen(true);
  const closeBookingPopup = () => setIsBookingPopupOpen(false);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <ScrollProgress />
      <Navigation onBookNow={openBookingPopup} />
      <main id="hero">
        <Hero onBookNow={openBookingPopup} />
        <About onBookNow={openBookingPopup} />
        <Services onBookNow={openBookingPopup} />
        <Gallery />
      </main>
      <Footer onBookNow={openBookingPopup} />
      <BookingPopup isOpen={isBookingPopupOpen} onClose={closeBookingPopup} />
    </div>
  );
}

export default App;
