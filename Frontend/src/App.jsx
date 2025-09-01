import React, { useState } from "react";
import Header from "./components/Header";

import PrivacyPolicy from "./components/PrivacyPolicy";
import Footer from "./components/Footer";
import Reviews from "./components/Reviews";
import Features from "./components/Features";
import SignupForm from "./components/SignupForm";
import Countdown from "./components/CountDown";
import Hero from "./components/Hero";

function App() {
  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <div className="font-sans">
      <>
        <Header />
        <Hero />
        <Features />
        <Countdown />
        <SignupForm />
        <Reviews />

        <PrivacyPolicy />

        <Footer setShowPrivacy={setShowPrivacy} />
      </>
    </div>
  );
}

export default App;
