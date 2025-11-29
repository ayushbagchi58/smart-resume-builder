
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const tabs = ["ATS-Friendly", "Professional", "Modern", "Creative"];


const templates = {
  "ATS-Friendly": [
    "/images/temp1.jpg",
    "/images/temp2.webp",
    "/images/temp3.jpg",
  ],
  Professional: [
    "/images/temp4.png",
    "/images/temp5.webp",
    "/images/temp6.webp",
  ],
  Modern: [
    "/images/temp7.webp",
    "/images/temp8.webp",
    "/images/temp9.webp",
  ],
  Creative: [
    "/images/temp10.webp",
    "/images/temp11.webp",
    "/images/temp12.webp",
  ],
};

const icons = {
  "ATS-Friendly": "/images/tempIc1.png",
  Professional: "/images/tempIc2.png",
  Modern: "/images/tempIc3.png",
  Creative: "/images/tempIc4.png",
};

const containerVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.12 } },
};

const leftCard = {
  hidden: { x: -140, opacity: 0, rotate: -6 },
  show: {
    x: -30,
    opacity: 1,
    rotate: -4,
    transition: { type: "spring", stiffness: 140, damping: 18 },
  },
};
const centerCard = {
  hidden: { scale: 0.96, opacity: 0, y: 24 },
  show: {
    scale: 1,
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 160, damping: 20 },
  },
};
const rightCard = {
  hidden: { x: 140, opacity: 0, rotate: 6 },
  show: {
    x: 30,
    opacity: 1,
    rotate: 4,
    transition: { type: "spring", stiffness: 140, damping: 18 },
  },
};

export default function ResumeTemplatesSection() {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [index, setIndex] = useState(0);

  const slides = templates[activeTab];
  const total = slides.length;

 
  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  const nextSlide = () => setIndex((prev) => (prev + 1) % total);
  const prevSlide = () => setIndex((prev) => (prev - 1 + total) % total);

  return (
    <section className="py-12 bg-white">
      <div className="max-w-6xl mx-auto px-6">
       
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            Make your Resume With
            <br />
            Proved Professional Templates.
          </h2>
          <p className="mt-3 text-sm text-gray-500 max-w-2xl mx-auto">
            Use one of our field-tested resume templates, designed by a team of
            HR experts and typographers.
          </p>
        </div>

        
        <div className="mt-6 flex justify-center">
  <nav
    className="inline-flex items-center rounded-lg bg-transparent p-1"
    aria-label="template categories"
  >
    {tabs.map((t) => (
      <button
        key={t}
        onClick={() => {
          setActiveTab(t);
          setIndex(0);
        }}
        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium focus:outline-none transition-colors ${
          activeTab === t
            ? "border-b-2 border-pink-400 text-gray-900"
            : "text-gray-500 hover:text-gray-700"
        }`}
        aria-pressed={activeTab === t}
      >
       
        <img
          src={icons[t]} 
          alt={`${t} icon`}
          className="w-4 h-4 object-contain"
        />
        <span>{t}</span>
      </button>
    ))}
  </nav>
</div>

        
        <motion.div
          className="relative mt-10 flex justify-center items-center"
          initial="hidden"
          animate="show"
          variants={containerVariants}
        >
          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={prevSlide}
            aria-label="previous templates"
            className="hidden sm:flex items-center justify-center absolute left-0 -ml-6 z-20 w-14 h-14 rounded-full shadow-lg"
            style={{
              background:
                "radial-gradient(circle at 30% 30%, #FFB86B, #F97316)",
            }}
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden
            >
              <path
                d="M12 15L7 10L12 5"
                stroke="#111827"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>

          
          <div className="relative w-full max-w-4xl px-4 sm:px-6 flex items-center justify-center gap-4">
           
            <motion.div
              key={slides[prevIndex]}
              variants={leftCard}
              className="relative w-44 sm:w-52 bg-white rounded-xl shadow-md overflow-hidden translate-y-3"
              style={{ boxShadow: "0 8px 20px rgba(15,23,42,0.08)" }}
            >
              <img
                src={slides[prevIndex]}
                alt="Resume Template Preview"
                className="w-full h-auto object-cover"
              />
            </motion.div>

          
            <motion.div
              key={slides[index]}
              variants={centerCard}
              className="relative w-48 sm:w-56 bg-white rounded-2xl shadow-2xl overflow-hidden z-10 -translate-y-2"
              style={{ minHeight: 240 }}
            >
              <img
                src={slides[index]}
                alt="Resume Template Main"
                className="w-full h-auto object-cover"
              />
            </motion.div>

           
            <motion.div
              key={slides[nextIndex]}
              variants={rightCard}
              className="relative w-44 sm:w-52 bg-white rounded-xl shadow-md overflow-hidden translate-y-3"
              style={{ boxShadow: "0 8px 20px rgba(15,23,42,0.08)" }}
            >
              <img
                src={slides[nextIndex]}
                alt="Resume Template Preview"
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </div>

          
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={nextSlide}
            aria-label="next templates"
            className="hidden sm:flex items-center justify-center absolute right-0 -mr-6 z-20 w-14 h-14 rounded-full shadow-lg"
            style={{
              background:
                "radial-gradient(circle at 70% 30%, #FFB86B, #F97316)",
            }}
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden
            >
              <path
                d="M8 5L13 10L8 15"
                stroke="#111827"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.button>
        </motion.div>

        
        <div className="mt-10 flex justify-center">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-3xl text-white font-semibold shadow-lg"
            style={{ background: "linear-gradient(90deg,#fb923c,#ec4899)" }}
          >
            <Link to="/resume">
              See More Templates <span aria-hidden>✨</span>
            </Link>
           
          </motion.button>
        </div>
      </div>
    </section>
  );
}
