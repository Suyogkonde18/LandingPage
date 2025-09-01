import React from "react";
import logo from "../images/images.png"; // Replace with your logo path

const Header = () => {
  return (
    <header className="fixed w-full bg-[#000000] shadow-md z-50 animate-fadeInDown">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo only */}
        <div className="flex items-center animate-scaleUp">
          <img
            src={logo}
            alt="AdsVyapar Logo"
            className="w-20 h-20 md:w-24 md:h-24 object-contain rounded-full transition-transform duration-300 hover:scale-110 hover:shadow-lg hover:shadow-white/50 animate-bounce"
          />
        </div>

        {/* Navigation */}
        <nav>
          <ul className="flex space-x-8 text-lg md:text-xl font-bold">
            {[
              { name: "Features", href: "#features" },
              { name: "Sign Up", href: "#signup" },
              { name: "Result", href: "#reviews" },
              
      
            ].map((link, index) => (
              <li key={index}>
                <a
                  href={link.href}
                  className={`text-white transition-all duration-300 transform hover:scale-110 inline-block animate-fadeInUp animate-delay-${(index + 1) * 200}`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
