import React, { useState } from "react";
import axios from "axios"; // Make sure axios is installed: npm install axios

const SignupForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    city: "",
    profession: "",
    whatsappNumber: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      // Replace this URL with your backend endpoint
      const response = await axios.post("http://localhost:5000/api/users", formData);

      // Handle success response
      setMessage(response.data.message || "🎉 Thank you for signing up!");
      setFormData({
        name: "",
        age: "",
        city: "",
        profession: "",
        whatsappNumber: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("❌ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="signup"
      className="py-20 px-6 md:px-12 flex flex-col items-center justify-center min-h-screen"
      style={{
        background: "linear-gradient(135deg, #011423, #0f3460, #16213e)",
        color: "#fff",
      }}
    >
      <h2 className="text-5xl md:text-6xl font-extrabold mb-10 text-center text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-600 animate-fadeInUp">
        Join Us Now
      </h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-lg w-full bg-white bg-opacity-10 backdrop-blur-md p-10 rounded-3xl shadow-2xl space-y-6 animate-scaleUp"
      >
        {[
          { name: "name", type: "text", placeholder: "Enter Full Name" },
          { name: "age", type: "number", placeholder: "Enter Your Age" },
          { name: "city", type: "text", placeholder: "Enter Your City" },
          { name: "profession", type: "text", placeholder: "Your Profession" },
          { name: "whatsappNumber", type: "text", placeholder: "WhatsApp Number" },
        ].map((field, index) => (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            value={formData[field.name]}
            onChange={handleChange}
            placeholder={field.placeholder}
            className="w-full border-2 border-gray-300 p-4 rounded-xl text-lg font-bold text-gray-900 placeholder-gray-700 focus:outline-none focus:ring-4 focus:ring-pink-400 focus:border-transparent transition duration-300 animate-fadeInUp"
            style={{
              animationDelay: `${index * 0.2 + 0.4}s`,
              backgroundColor: "rgba(255, 255, 255, 0.85)",
            }}
            required
          />
        ))}

        <button
          type="submit"
          className={`w-full bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white text-xl font-bold px-6 py-4 rounded-xl shadow-lg transform transition hover:scale-110 hover:shadow-2xl animate-fadeInUp ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={loading}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>

      {message && (
        <p className="mt-6 text-center text-lg font-semibold text-yellow-400 animate-fadeInUp">
          {message}
        </p>
      )}
    </section>
  );
};

export default SignupForm;
