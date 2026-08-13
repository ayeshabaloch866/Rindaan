import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SignatureDishes from './components/SignatureDishes';
import FullMenu from './components/FullMenu';
import Gallery from './components/Gallery';
import Reviews from './components/Reviews';
import LocationHours from './components/LocationHours';
import Footer from './components/Footer';
import ReservationModal from './components/ReservationModal';
import ScrollProgressBar from './components/ScrollProgressBar';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import StringLightDivider from './components/StringLightDivider';

export default function App() {
  const [reservationOpen, setReservationOpen] = useState(false);

  const handleOpenReservation = () => setReservationOpen(true);
  const handleCloseReservation = () => setReservationOpen(false);

  return (
    <div className="min-h-screen bg-[#3b2414] text-[#f8f5ef] font-outfit relative">
      <ScrollProgressBar />
      <Navbar onOpenReservation={handleOpenReservation} />
      <main>
        <Hero onOpenReservation={handleOpenReservation} />
        <StringLightDivider />
        <About />
        <StringLightDivider />
        <SignatureDishes onOpenReservation={handleOpenReservation} />
        <StringLightDivider />
        <FullMenu />
        <StringLightDivider />
        <Gallery />
        <StringLightDivider />
        <Reviews />
        <StringLightDivider />
        <LocationHours onOpenReservation={handleOpenReservation} />
        <StringLightDivider />
      </main>
      <Footer onOpenReservation={handleOpenReservation} />
      <ScrollToTopButton />
      <WhatsAppButton />
      
      <ReservationModal
        isOpen={reservationOpen}
        onClose={handleCloseReservation}
      />
    </div>
  );
}
