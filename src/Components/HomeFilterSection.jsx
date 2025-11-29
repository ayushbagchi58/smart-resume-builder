import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const categories = [
  "Arts, Culture & Media",
  "Banking & Finance",
  "Business",
  "Education",
  "Student",
  "Sales, Support & Marketing",
  "Infrastructure & Engineering",
  "Public Sector",
  "Science & Research",
  "Service Industry",
  "Technology",
];

export default function HomeFilterSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="flex flex-col items-center justify-center py-16 px-4 text-center bg-white">
      
      <motion.h2
        className="text-3xl md:text-4xl font-bold mb-2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Get Inspired by Resume <br className="hidden md:block" /> 
        Samples from Various Industry
      </motion.h2>

      
      <motion.div
        className="flex flex-wrap justify-center gap-3 mt-8 max-w-4xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.07 },
          },
        }}
      >
        {categories.map((cat, index) => (
          <motion.button
            key={index}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelected(cat)}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            className={`px-5 py-2 rounded-full border text-sm md:text-base font-medium transition-all duration-300
              ${
                selected === cat
                  ? "bg-orange-500 text-white border-orange-500"
                  : "border-orange-300 text-gray-800 hover:border-orange-500 hover:text-orange-500"
              }`}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="mt-10 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
      >
      <Link to="/resume">
        Explore Templates ✨
      </Link>
      </motion.button>
    </section>
  );
}
