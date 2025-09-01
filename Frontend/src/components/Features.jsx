// Features.jsx
import React from "react";
import { motion } from "framer-motion";

const Features = () => {
  const features = [
    { title: "Data Security", description: "Your personal data is fully protected with advanced security measures." },
    { title: "User Privacy", description: "Your data is used only to improve our services." },
    { title: "Transparency", description: "You are always informed of any policy updates." },
    { title: "Data Deletion", description: "You can request to delete your data at any time." },
  ];

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
    }),
  };

  return (
    <section
      id="features"
      className="py-20 px-6 md:px-12 flex flex-col items-center pt-36"
      style={{ backgroundColor: "#000000", minHeight: "80vh" }}
    >
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-white"
      >
        Key Features
      </motion.h2>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(255,255,255,0.2)" }}
            className="p-8 rounded-xl shadow-lg bg-[#111111] text-center"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
            <p className="text-gray-300 font-medium">{feature.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;
