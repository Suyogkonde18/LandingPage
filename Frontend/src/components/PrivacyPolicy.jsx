import React from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const PrivacyPolicy = () => {
  return (
    <section
      className="container mx-auto px-6 py-20 max-w-5xl text-white relative"
      style={{ paddingTop: "120px", marginTop: "-120px" }}
    >
      {/* Title */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-8 text-center text-white"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        Privacy Policy
      </motion.h1>

      {/* Last updated */}
      <motion.p
        className="mb-12 text-lg font-medium text-center text-white"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.2 }}
      >
        Last updated:{" "}
        <span className="font-semibold text-white">August 7, 2025</span>
      </motion.p>

      {/* Sections */}
      {[
        {
          title: "Data Retention",
          delay: 0.3,
          content:
            "We retain your personal data only as long as necessary for the purposes outlined in this policy, such as fulfilling legal obligations, resolving disputes, or maintaining service quality.",
        },
        {
          title: "Data Security",
          delay: 0.4,
          content:
            "We implement industry-standard security measures to protect your data from unauthorized access, disclosure, or loss. However, no method of electronic transmission or storage is 100% secure, and we cannot guarantee absolute security.",
        },
        {
          title: "Your Rights",
          delay: 0.5,
          content:
            "You have the right to access, update, or delete your personal data, request a copy of the personal data we hold about you, withdraw consent for processing your information at any time, and request restriction of processing in certain circumstances.",
        },
        {
          title: "Third-Party Links",
          delay: 0.6,
          content:
            "Our website may include links to third-party websites. We are not responsible for their privacy practices or content. We recommend reading their privacy policies before sharing personal information.",
        },
      ].map((section, index) => (
        <motion.div
          key={index}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ delay: section.delay }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-4 text-white">
            {section.title}
          </h2>
          <p className="text-lg font-normal text-white leading-relaxed">
            {section.content}
          </p>
        </motion.div>
      ))}
    </section>
  );
};

export default PrivacyPolicy;
