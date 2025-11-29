
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const container = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.08,
      duration: 0.6,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.48, ease: 'easeOut' } },
};

export default function HeroResumeSection() {
  return (
    <motion.section
      className="w-full flex justify-center px-6 py-10 md:py-14"
      variants={container}
      initial="hidden"
      animate="visible"
      aria-label="Hero: Create your resume"
    >
     
      <div
        className="relative max-w-5xl w-full rounded-2xl overflow-hidden"
        style={{
         
          background:
            'linear-gradient(90deg, #ffd6b5 0%, #ff9e70 45%, #ff80a0 100%)',
          boxShadow: '0 8px 30px rgba(0,0,0,0.08)',
        }}
      >
       
        <motion.svg
          className="absolute -left-6 -top-6 w-36 h-36 md:w-44 md:h-44 opacity-25"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ rotate: [0, -6, 0] }}
          transition={{ duration: 6, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        >
          <polygon
            points="50,6 61,36 95,36 67,57 78,91 50,70 22,91 33,57 5,36 39,36"
            stroke="#5b2b0d"
            strokeWidth="2.5"
            strokeOpacity="0.22"
            fill="none"
          />
        </motion.svg>

        
        <motion.svg
          className="absolute -right-6 -top-6 w-36 h-36 md:w-44 md:h-44 opacity-25 rotate-6"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ rotate: [0, 6, 0] }}
          transition={{ duration: 7, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        >
          <polygon
            points="50,6 61,36 95,36 67,57 78,91 50,70 22,91 33,57 5,36 39,36"
            stroke="#5b2b0d"
            strokeWidth="2.5"
            strokeOpacity="0.22"
            fill="none"
          />
        </motion.svg>

        {/* Content */}
        <div className="relative px-8 md:px-12 lg:px-16 py-10 md:py-16 text-center">
          <motion.h2
            variants={item}
            className="text-2xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-gray-900"
            style={{ lineHeight: 1.03 }}
          >
            Ready to Land Your Next Job With A Perfect Resume?
          </motion.h2>

          <motion.p variants={item} className="mt-4 md:mt-6 text-xs md:text-sm lg:text-base text-gray-900 max-w-3xl mx-auto">
            Let clever-CV guide you with expect AI tools-build,improve,and export your resume in minutes
          </motion.p>

          
          <motion.div variants={item} className="mt-8 md:mt-10 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-3 md:gap-4 px-6 md:px-8 py-3 md:py-3.5 rounded-full text-white font-semibold shadow-[0_8px_20px_rgba(255,124,115,0.18)] focus:outline-none"
              style={{
                background: 'linear-gradient(90deg,#f36b21 0%, #ff7a3d 40%, #ec4b89 100%)',
              }}
            >
              <Link to="/careerCraft">
                <span className="text-sm md:text-base">Create your resume</span>
              </Link>
             

             
              <motion.svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 md:w-5 md:h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ rotate: 0 }}
                animate={{ rotate: [0, 30, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <path d="M12 2l1.9 4.1L18 8l-4.1 1.9L12 14l-1.9-4.1L6 8l4.1-1.9L12 2z" />
              </motion.svg>
            </motion.button>
          </motion.div>

         
          <div className="pointer-events-none">
            <motion.svg
              className="absolute left-1/3 top-1/2 w-6 h-6 md:w-8 md:h-8"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <polygon points="12,2 14,9 21,9 15.5,13 17.5,20 12,15.8 6.5,20 8.5,13 3,9 10,9" fill="#fff" fillOpacity="0.18" />
            </motion.svg>

            <motion.svg
              className="absolute right-1/4 top-[58%] w-4 h-4 md:w-5 md:h-5"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 3.6, repeat: Infinity }}
            >
              <polygon points="12,2 14,9 21,9 15.5,13 17.5,20 12,15.8 6.5,20 8.5,13 3,9 10,9" fill="#fff" fillOpacity="0.14" />
            </motion.svg>

           
            <motion.svg
              className="absolute right-8 bottom-8 w-5 h-5 md:w-6 md:h-6"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              animate={{ scale: [0.95, 1.08, 0.95] }}
              transition={{ duration: 4.2, repeat: Infinity }}
            >
              <polygon points="12,2 14,9 21,9 15.5,13 17.5,20 12,15.8 6.5,20 8.5,13 3,9 10,9" fill="#fff" fillOpacity="0.12" />
            </motion.svg>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
