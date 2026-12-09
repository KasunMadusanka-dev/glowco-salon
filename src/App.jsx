
import { useState } from 'react';
import { Calendar } from 'lucide-react';
import { Routes, Route } from 'react-router-dom';

import ScrollToTop from './components/ScrollToTop';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import StudioLookbook from './components/StudioLookbook';
import StylistsSection from './components/StylistsSection';
import AboutSection from './components/AboutSection';
import WhyChooseUs from './components/WhyChooseUs';
import OffersSection from './components/OffersSection';
import TestimonialsAndFaq from './components/TestimonialsAndFaq';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';
import MyBookingsPage from './pages/MyBookingsPage';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingSelection, setBookingSelection] = useState(null);

  const openBookingModal = (selection = null) => {
    setBookingSelection(selection);
    setBookingOpen(true);
  };

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-[#FCFBF8] pb-20 text-[#2B1E16] sm:pb-0">
              <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#2B1E16] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FCFBF8] focus:shadow-lg"
              >
                Skip to main content
              </a>

              <Navbar onBookNow={openBookingModal} />

              <main id="main-content" tabIndex={-1} className="focus:outline-none">
                <Hero onBookNow={openBookingModal} />
                <ServicesSection onBookService={openBookingModal} />
                <StudioLookbook onBookLook={openBookingModal} />
                <StylistsSection onBookStylist={openBookingModal} />
                <AboutSection onBookNow={openBookingModal} />
                <WhyChooseUs />
                <OffersSection onClaimOffer={openBookingModal} />
                <TestimonialsAndFaq />
                <ContactSection onBookNow={openBookingModal} />
              </main>

              <Footer onBookNow={openBookingModal} />

              {/* Mobile Sticky Booking Bar */}
              <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E6DACB] bg-[#FCFBF8]/95 px-4 py-3 shadow-[0_-8px_24px_rgba(43,30,22,0.08)] backdrop-blur-md sm:hidden">
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2B1E16] px-5 py-3 text-sm font-semibold text-[#FCFBF8] shadow-sm transition-colors hover:bg-[#3E2C22]"
                >
                  <Calendar className="h-4 w-4 text-[#E8DDD0]" />
                  <span>Book Appointment</span>
                </button>
              </div>

              {bookingOpen && (
                <BookingModal
                  initialSelection={bookingSelection}
                  onClose={() => setBookingOpen(false)}
                />
              )}
            </div>
          }
        />

        <Route path="/login" element={<LoginPage />} />

        <Route path="/register" element={<RegisterPage />} />

        <Route path="/account" element={<AccountPage />} />

        <Route path="/my-bookings" element={<MyBookingsPage />} />
      </Routes>
    </>
  );
}
