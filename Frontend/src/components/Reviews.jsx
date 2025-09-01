// Reviews.jsx
import React from "react";
import { motion } from "framer-motion";

const Reviews = () => {
  const reviews = [
    { 
      name: "Suyog Konde", 
      comment: "This platform made starting my online business super easy. The strategies really work!", 
      rating: 5 
    },
    { 
      name: "Om Saste", 
      comment: "Perfect for entrepreneurs! I learned how to grow my online presence quickly and effectively.", 
      rating: 5 
    },
    { 
      name: "Shubham Bhade", 
      comment: "A must-have for anyone starting an online business. Clear guidance and top support.", 
      rating: 4 
    },
    { 
      name: "Prakash Arya", 
      comment: "Thanks to this platform, I scaled my online store and increased my sales in no time.", 
      rating: 5 
    },
  ];

  return (
    <section
      id="reviews"
      className="py-24 px-6 md:px-12 flex flex-col items-center pt-36"
      style={{ backgroundColor: "#000000", minHeight: "100vh" }}
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-4xl md:text-6xl font-extrabold mb-16 text-center text-white"
      >
        What People Are Saying
      </motion.h2>

      {/* Review Cards */}
      <div className="flex flex-wrap justify-center gap-8">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6, ease: "easeOut" }}
            whileHover={{ scale: 1.05, boxShadow: "0px 4px 20px rgba(255,255,255,0.2)" }}
            className="bg-[#111111] p-8 rounded-2xl shadow-lg w-72 text-center"
          >
            <p className="text-gray-300 mb-4 font-medium text-lg">
              "{review.comment}"
            </p>
            <p className="font-bold text-white text-xl">{review.name}</p>
            <p className="text-yellow-400 mt-2 text-lg">
              {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
