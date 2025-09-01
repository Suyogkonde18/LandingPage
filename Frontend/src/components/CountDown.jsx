// Countdown.jsx
import React, { useState, useEffect } from "react";

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const launchDate = new Date("2025-09-01T00:00:00").getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative py-20 flex flex-col items-center justify-center text-center overflow-hidden" style={{ background: "linear-gradient(135deg, #6B5B95, #FF6F61, #88B04B)" }}>
      <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-white animate-fadeInUp">
        Countdown to Launch
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        {["days", "hours", "minutes", "seconds"].map((unit, index) => (
          <div
            key={unit}
            className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-3xl shadow-2xl w-28 md:w-36 transform transition-transform duration-500 hover:scale-110 animate-scaleUp"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <p className="text-4xl md:text-5xl font-bold text-white animate-pulse">
              {timeLeft[unit]}
            </p>
            <p className="text-white text-lg uppercase mt-2">{unit}</p>
          </div>
        ))}
      </div>

      {/* Floating particles / decorative shapes */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-pink-500 rounded-full mix-blend-multiply opacity-20 animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply opacity-20 animate-pulse-slow"></div>
    </section>
  );
};

export default Countdown;
