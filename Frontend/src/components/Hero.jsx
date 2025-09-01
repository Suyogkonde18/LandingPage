import React from "react";

const Hero = () => {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center py-36 px-6 md:px-12"
      style={{ backgroundColor: "#011423", minHeight: "100vh" }}
    >
      {/* Slogan with gradient colors and animation */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 animate-fadeInUp">
        Want to Start <span className="text-green-400">Earning Online</span>,{" "}
        <br />
        But Don’t Know Where to Begin?
      </h1>

      {/* Subtitle with multi-colored text */}
      <p className="text-lg md:text-2xl lg:text-3xl mb-12 animate-fadeInUp animate-delay-200">
        <span className="text-blue-400">We</span> help you get started with{" "}
        <span className="text-pink-400">the right tools</span> and{" "}
        <span className="text-yellow-400">guidance</span>.
      </p>

      <div className="w-full max-w-7xl mx-auto overflow-hidden rounded-xl shadow-2xl animate-scaleUp">
        <video
          controls
          playsInline
          preload="auto"
          className="w-full h-[90vh] object-cover rounded-xl"
        >
          <source src="/video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
};

export default Hero;
