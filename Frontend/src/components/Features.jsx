// Features.jsx
import React from "react";

const Features = () => {
  const features = [
    { title: "Data Security", description: "Your personal data is protected with strict security measures." },
    { title: "User Privacy", description: "We use your personal data only to provide and improve our services." },
    { title: "Transparency", description: "You will be notified of any updates to our Privacy Policy promptly." },
    { title: "Cookie Management", description: "We use cookies and similar technologies to enhance your experience." },
    { title: "Consent Control", description: "You have control over your consent for data processing activities." },
    { title: "Data Retention", description: "Personal and usage data is retained only as long as necessary." },
    { title: "Data Transfer Safety", description: "We take steps to ensure secure data transfer across regions." },
    { title: "Data Deletion", description: "You can request deletion of your personal data anytime." },
    { title: "Child Privacy", description: "We do not knowingly collect data from children under 13 years." },
    { title: "Legal Compliance", description: "We comply with applicable laws and legal obligations regarding your data." },
  ];

  const cardBackgrounds = [
    "from-purple-800 via-purple-700 to-purple-600",
    "from-blue-800 via-blue-700 to-blue-600",
    "from-green-800 via-green-700 to-green-600",
    "from-pink-800 via-pink-700 to-pink-600",
    "from-yellow-800 via-yellow-700 to-yellow-600",
  ];

  return (
   <section
  id="features"
  className="py-20 px-6 md:px-12 flex flex-col items-center pt-36" // add pt-36 to offset fixed header
  style={{ backgroundColor: "#0A1A2F", minHeight: "80vh" }}
>
      <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400 animate-fadeInUp">
        Key Features
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-center">
        {features.map((feature, index) => (
          <div
            key={feature.title}
            className={`p-8 rounded-xl shadow-lg transform transition-transform duration-300 hover:scale-105 animate-fadeInUp bg-gradient-to-r ${cardBackgrounds[index % cardBackgrounds.length]}`}
            style={{ animationDelay: `${index * 0.2}s` }}
          >
            <h3 className="text-2xl font-bold mb-4 text-white">
              {feature.title}
            </h3>
            <p className="text-gray-200">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
