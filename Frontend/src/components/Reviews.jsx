// Reviews.jsx
import React from "react";

const Reviews = () => {
  const reviews = [
    { name: "Alice Johnson", comment: "AdsVyapar helped me start earning online within days! Highly recommend.", rating: 5 },
    { name: "Bob Smith", comment: "The platform is secure, easy to use, and extremely reliable.", rating: 4 },
    { name: "Charlie Brown", comment: "Amazing support and smooth interface. It really helped me grow my business.", rating: 5 },
    { name: "Diana Prince", comment: "User-friendly and fast! I can manage everything without hassle.", rating: 4 },
    { name: "Ethan Hunt", comment: "The results are real. I am impressed by how quickly I saw progress.", rating: 5 },
    { name: "Fiona Gallagher", comment: "Highly customizable and intuitive. Exactly what I needed.", rating: 4 },
  ];

  return (
    <section
  id="reviews"
  className="py-24 px-6 md:px-12 flex flex-col items-center pt-36" // <-- increase top padding
  style={{ backgroundColor: "#0A1A2F", minHeight: "100vh" }}
>

      {/* Heading */}
      <h2 className="text-4xl md:text-6xl font-extrabold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 animate-fadeInUp">
        What People Are Saying
      </h2>

      {/* Review Cards */}
      <div className="flex flex-wrap justify-center gap-8">
        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-[#011423] p-8 rounded-2xl shadow-xl w-64 md:w-72 transform transition duration-500 hover:scale-105 animate-scaleUp"
            style={{ animationDelay: `${index * 0.3}s` }}
          >
            <p className="text-gray-200 mb-4 font-medium text-lg animate-fadeInUp">
              "{review.comment}"
            </p>
            <p className="font-bold text-white text-xl animate-fadeInUp">
              {review.name}
            </p>
            <p className="text-yellow-400 mt-2 text-lg animate-fadeInUp">
              {"★".repeat(review.rating) + "☆".repeat(5 - review.rating)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Reviews;
