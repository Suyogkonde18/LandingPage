import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqData = [
  {
    question: "How much time do I have to give in a day?",
    answer: "You can dedicate as little as 1–2 hours daily to get started."
  },
  {
    question: "Can I start with Smart Phone Only?",
    answer: "Yes! You can start with just your smartphone."
  },
  {
    question: "I am a beginner, can I do this?",
    answer:
      "100%! Everything is explained step-by-step, so even if you're starting from zero, you can do it confidently."
  },
  {
    question: "Is this legal?",
    answer: "Yes, everything you’ll do is 100% legal and safe."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-gradient-to-b from-gray-900 via-gray-800 to-black min-h-screen flex flex-col items-center py-16 px-6">
      {/* Heading */}
      <h2 className="text-green-400 text-4xl font-extrabold mb-3 text-center">
        Frequently Asked Questions
      </h2>
      <p className="text-gray-300 mb-10 text-lg text-center max-w-xl">
        Answered simply so you can get started easily
      </p>

      {/* FAQ Items */}
      <div className="w-full max-w-3xl space-y-4">
        {faqData.map((faq, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-700 hover:border-green-400 transition-all duration-300"
          >
            {/* Question */}
            <button
              className="flex justify-between items-center w-full text-left"
              onClick={() => toggleFAQ(index)}
            >
              <h3 className="text-lg sm:text-xl font-semibold text-gray-100">
                {faq.question}
              </h3>
              {openIndex === index ? (
                <ChevronUp className="text-green-400 w-6 h-6" />
              ) : (
                <ChevronDown className="text-green-400 w-6 h-6" />
              )}
            </button>

            {/* Answer with animation */}
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === index ? "max-h-40 mt-4" : "max-h-0"
              }`}
            >
              <p className="text-gray-300 text-base leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
