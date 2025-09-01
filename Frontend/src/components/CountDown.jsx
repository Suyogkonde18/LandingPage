// Countdown.jsx
import React, { useState, useEffect } from "react";

const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const launchDate = new Date("2025-09-01T00:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = launchDate - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateTimer(); // Start immediately
    const timer = setInterval(updateTimer, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative py-16 flex flex-col items-center justify-center text-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #6B5B95, #FF6F61, #88B04B)",
      }}
    >
      <h2 className="text-4xl md:text-5xl font-extrabold mb-10 text-white animate-fadeInUp">
        Countdown to Launch
      </h2>

      {/* Responsive layout */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-6">
        {["days", "hours", "minutes", "seconds"].map((unit, index) => (
          <div
            key={unit}
            className="bg-white/10 backdrop-blur-md p-4 md:p-6 rounded-3xl shadow-xl w-24 h-24 md:w-28 md:h-28 flex flex-col items-center justify-center transition-transform duration-500 hover:scale-105"
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <p className="text-2xl md:text-4xl font-bold text-white animate-pulse">
              {timeLeft[unit]}
            </p>
            <p className="text-white text-xs md:text-sm uppercase mt-1">{unit}</p>
          </div>
        ))}
      </div>

      {/* Decorative animated circles */}
      <div className="absolute top-5 left-5 w-24 h-24 bg-pink-500 rounded-full mix-blend-multiply opacity-20 animate-pulse-slow"></div>
      <div className="absolute bottom-5 right-5 w-28 h-28 bg-blue-400 rounded-full mix-blend-multiply opacity-20 animate-pulse-slow"></div>
    </section>
  );
};

export default Countdown;
