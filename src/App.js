import React from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import ReviewsCarousel from "./components/ReviewsCarousel";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <ReviewsCarousel />
      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;
