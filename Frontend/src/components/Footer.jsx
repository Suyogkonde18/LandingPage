import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 border-t border-gray-700">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div className="space-y-4">
          <h3 className="text-2xl font-extrabold text-white">Business With Abhinay</h3>
          <p className="text-gray-400">
            Empowering you to start earning online safely and efficiently. 
            Join thousands of users growing with us.
          </p>
          <Link
            to="/privacy-policy"
            className="block mt-2 underline hover:text-gray-400 transition"
          >
            Privacy Policy
          </Link>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-4">
            <a
              href="#"
              className="p-3 bg-gray-800 rounded-full hover:bg-gray-600 transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="p-3 bg-gray-800 rounded-full hover:bg-gray-600 transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="p-3 bg-gray-800 rounded-full hover:bg-gray-600 transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="p-3 bg-gray-800 rounded-full hover:bg-gray-600 transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Useful Links */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-white">Useful Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li>
              <a href="#features" className="hover:text-white transition">Features</a>
            </li>
            <li>
              <a href="#reviews" className="hover:text-white transition">Reviews</a>
            </li>
            <li>
              <a href="#signup" className="hover:text-white transition">Sign Up</a>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-white">Contact Us</h4>
          <p>Email: <span className="text-gray-400">abhinayjedhe@outlook.com</span></p>
          <p>Phone: <span className="text-gray-400">+91 87977197212</span></p>
          <p>Address: <span className="text-gray-400">Pune, India</span></p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-500">
        © {new Date().getFullYear()} AdsVyapar. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
