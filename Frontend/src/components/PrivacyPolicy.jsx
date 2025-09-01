import React from "react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const PrivacyPolicy = () => {
  return (
    <section
      id="privacy"
      className="container mx-auto px-6 py-20 max-w-5xl text-white"
      style={{ paddingTop: "120px", marginTop: "-120px" }} // adjust 120px based on your header
    >
      {/* Heading */}
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold mb-8 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-yellow-400"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        Privacy Policy
      </motion.h1>

      {/* Last updated */}
      <motion.p
        className="mb-10 text-lg font-medium text-gray-400 text-center"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.2 }}
      >
        Last updated:{" "}
        <span className="font-semibold text-gray-300">August 7, 2025</span>
      </motion.p>

      {/* Section 5 */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.3 }}
      >
        <h2 className="text-3xl font-bold mt-12 mb-4 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
          Data Retention
        </h2>
        <p className="mb-6 text-lg font-normal text-gray-200 leading-relaxed">
          We retain your{" "}
          <strong className="text-pink-400">personal data</strong> only as long
          as necessary for the purposes outlined in this policy, such as
          fulfilling legal obligations, resolving disputes, or maintaining
          service quality.
        </p>
      </motion.div>

      {/* Section 6 */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-3xl font-bold mt-12 mb-4 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
          Data Security
        </h2>
        <p className="mb-6 text-lg font-normal text-gray-200 leading-relaxed">
          We implement{" "}
          <strong className="text-pink-400">
            industry-standard security measures
          </strong>{" "}
          to protect your data from unauthorized access, disclosure, or loss.
          However, no method of electronic transmission or storage is 100%
          secure, and we cannot guarantee absolute security.
        </p>
      </motion.div>

      {/* Section 7 */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-3xl font-bold mt-12 mb-4 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
          Your Rights
        </h2>
        <p className="mb-6 text-lg font-normal text-gray-200 leading-relaxed">
          You have the right to{" "}
          <strong className="text-pink-400">access, update, or delete</strong>{" "}
          your personal data, request a copy of the personal data we hold about
          you, withdraw consent for processing your information at any time, and
          request restriction of processing in certain circumstances.
        </p>
      </motion.div>

      {/* Section 8 */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-3xl font-bold mt-12 mb-4 text-gradient bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-400">
          Third-Party Links
        </h2>
        <p className="mb-6 text-lg font-normal text-gray-200 leading-relaxed">
          Our website may include links to{" "}
          <strong className="text-pink-400">third-party websites</strong>. We
          are not responsible for their privacy practices or content. We
          recommend reading their privacy policies before sharing personal
          information.
        </p>
      </motion.div>
    </section>
  );
};

export default PrivacyPolicy;
