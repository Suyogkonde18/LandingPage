import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import PrivacyPolicy from "./components/PrivacyPolicy";
import Footer from "./components/Footer";
import Reviews from "./components/Reviews";
import Features from "./components/Features";
import SignupForm from "./components/SignupForm";
import Countdown from "./components/CountDown";
import Hero from "./components/Hero";
import FAQ from "./components/FAQ";

function App() {
  return (
    <Router>
      <div className="font-sans">
        <Header />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Features />
                <Countdown />
                <SignupForm />
                <FAQ />
                <Reviews />
              </>
            }
          />

          {/* Privacy Policy Page */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
