import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center pt-32 md:pt-40 px-4 md:px-12"
      style={{ backgroundColor: "#000000", minHeight: "100vh" }}
    >
      {/* Slogan */}
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-3xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-wide text-white leading-snug"
      >
        Want to Start{" "}
        <span className="text-white font-extrabold">Earning Online</span>, <br />
        But Don’t Know Where to Begin?
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-base md:text-xl lg:text-2xl mb-10 text-white font-bold"
      >
        We help you get started with the right tools and guidance.
      </motion.p>

      {/* Video Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 1 }}
        whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,255,255,0.5)" }}
        className="w-full max-w-7xl mx-auto overflow-hidden rounded-2xl shadow-2xl border-2 border-gray-700"
      >
        <video
          controls
          playsInline
          preload="auto"
          className="w-full h-auto max-h-[75vh] md:max-h-[95vh] object-cover rounded-2xl"
        >
          <source src="/main.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>
    </section>
  );
};

export default Hero;
