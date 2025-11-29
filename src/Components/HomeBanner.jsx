import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
export default function HomeBanner() {
  return (
    <section className="w-full bg-white mt-[-20px] text-center px-6 py-16 md:py-20">
    <motion.div
  initial={{ opacity: 0, y: -15 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  className="inline-block rounded-full border-4 border-double border-orange-200 px-4 py-1 text-sm font-medium text-gray-600 mb-6 shadow-sm"
>
  Smarter Resumes. Better job prospects <img src="/images/bannerarrow.png" alt="Arrow icon" className="inline-block h-7 w-9 ml-1 relative -top-px" />
</motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="font-sans text-3xl md:text-5xl font-bold text-gray-900 leading-snug"
      >
        Build Your Perfect Resume <br />
        Smarter,Faster,with AI.
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="font-sans mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg"
      >
        Land your next job with one of the best AI resume builders online. Work
        from your computer or phone.
      </motion.p>

      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="flex justify-center gap-4 mt-8 flex-wrap"
      >
        <Link to="/careerCraft">
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-md font-medium shadow-md transition flex items-center gap-2">
          Create your resume
          <img
            src="/images/Frame1.png"
            alt="resume icon"
            className="w-5 h-5"
          />
        </button>
        </Link>
        

        <button className="border border-orange-500 hover:bg-orange-500 hover:text-white text-black px-6 py-3 rounded-md font-medium shadow-md transition flex items-center gap-2">
          Upgrade your resume
          <img
            src="/images/Frame2.png"
            alt="upgrade icon"
            className="w-5 h-5"
          />
        </button>
      </motion.div>

     
     <motion.div
  initial={{ scale: 0.9, opacity: 0 }}
  animate={{ scale: 1, opacity: 1 }}
  transition={{ delay: 0.7, duration: 0.6 }}
  className="
    mt-12 
    inline-block 
    bg-gradient-to-r from-orange-400 to-pink-500 
    w-full md:w-[900px] 
    h-auto 
    px-8 md:px-16 
    py-10 
    rounded-xl 
    shadow-lg
    text-center
  "
>
  <h5 className="
    text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 
    font-bold 
    text-white
    tracking-wider md:tracking-widest
  ">
    Resume
  </h5>
</motion.div>


    
  <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1, duration: 0.8 }}
  className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto"
>
  <div className="flex items-center space-x-4">
    <img src="/images/Group 6435.png" alt="Pencil icon" className="h-10 w-10 flex-shrink-0" />
    <p className="text-base text-gray-700">
      Easy drag-and-drop editor
    </p>
  </div>

  <div className="flex items-center space-x-4">
    <img src="/images/1m+pro.png" alt="Pages icon" className="h-10 w-10 flex-shrink-0" />
    <p className="text-base text-gray-700">
      1M+ professionally-designed templates
    </p>
  </div>

  <div className="flex items-center space-x-4">
    <img src="/images/generate.png" alt="Lightning bolt icon" className="h-10 w-10 flex-shrink-0" />
    <p className="text-base text-gray-700">
      Generate content and media with AI
    </p>
  </div>

  <div className="flex items-center space-x-4">
    <img src="/images/download.png" alt="Download arrow icon" className="h-10 w-10 flex-shrink-0" />
    <p className="text-base text-gray-700">
      Download or share designs easily
    </p>
  </div>
</motion.div>
    </section>
  );
}
