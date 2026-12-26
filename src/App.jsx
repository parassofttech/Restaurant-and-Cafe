
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";

import StorySection from "./components/StorySection";
import MenuSection from "./components/MenuSection";
import ReservationModal from "./components/ReservationModal";
import { useState } from "react";
import SignatureSection from "./components/SignatureSection";
import GallerySection from "./components/GallerySection";
import EventsSection from "./components/EventsSection";
import ReviewsSection from "./components/ReviewsSection";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";


function App() {
 
const [reserveOpen, setReserveOpen] = useState

(false);

  const handleReserve = () => {
    console.log("Open reservation modal");
};
const scrollToReserve = () => {
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
<BrowserRouter>
    <main className="bg-[#0c0b09]">
      <Navbar
        brandName="EMBER & BEAN"
        brandTagline="Kitchen • Roastery"
        onReserveClick={handleReserve}
      />
      <HeroSection onReserveClick={handleReserve} />
      <StorySection
  onExploreMenu={() =>
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" })
  }
/>
   <MenuSection onReserveClick={() => setReserveOpen(true)} />
    
      <SignatureSection
  onReserveClick={() =>
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })
  }
/>
     <GallerySection
  onReserveClick={() =>
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })
  }
/>
    <EventsSection
  onReserveClick={() =>
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })
  }
/>
     
     <ReviewsSection
  onReserveClick={() =>
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })
  }
/>
<ReservationModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
        onConfirm={(data) => console.log("Booking:", data)}
      />
    <FAQSection
  onReserveClick={() =>
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth" })
  }
/>   
<Footer onReserveClick={scrollToReserve} />
    </main>




    </BrowserRouter>

  )
}

export default App
