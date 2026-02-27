import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Rooms from "./components/Rooms";
import Amenities from "./components/Amenities";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import Contact from "./components/Contact";
import { ThemeProvider } from "./context/ThemeContext";

// Asset Imports
import lobbyImg from "./assets/lobby.png";
import roomImg from "./assets/room.png";
import exteriorImg from "./assets/exterior.png";

// Home Page Component
function HomePage() {
  return (
    <>
      <Hero lobbyImage={lobbyImg} />
      <Rooms roomImage={roomImg} />
      <Amenities />
      <Gallery image={exteriorImg} />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <div className="min-h-screen">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
        </div>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
