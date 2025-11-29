import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const CreateResumeSection = () => {
  return (
    <div className="flex justify-center items-center py-10">
      <div className="bg-[#1f1f1f] rounded-[52px] shadow-xl overflow-hidden flex flex-col px-8 py-6 lg:gap-x-15 lg:flex-row max-w-6xl w-full">

       
        <motion.div 
          className="lg:w-1/2 p-8 lg:p-6 flex flex-col justify-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h2 className="text-white sm:text-4xl mb-8 font-normal">
            Create A Unique Resume In Minutes
          </h2>

          <div className="space-y-6 mb-10">
            
            <div className="flex items-start">
              <div className="flex-shrink-0 p-3">
                <img
                  src="./images/Group 6475.png"
                  alt="Professional Templates"
                  className="h-10 w-10"
                />
              </div>
              <div className="ml-4">
                <h3 className="text-white text-lg font-semibold">
                  Thousands Of Professional-Looking Templates
                </h3>
                <p className="text-gray-400 text-sm">
                  Choose A Template Tailored To Your Industry And Unique
                  Qualifications One That Matches Your Personality.
                </p>
              </div>
            </div>

       
            <div className="flex items-start">
              <div className="flex-shrink-0 p-3">
                <img
                  src="./images/Group 6480.png"
                  alt="Free Graphic Elements"
                  className="h-10 w-10"
                />
              </div>
              <div className="ml-4">
                <h3 className="text-white text-lg font-semibold">
                  Millions Of Free Graphic Elements
                </h3>
                <p className="text-gray-400 text-sm">
                  Show Your Creativity On Your CV With Graphics, Shapes, And
                  Illustrations For A Designer Touch.
                </p>
              </div>
            </div>

         
            <div className="flex items-start">
              <div className="flex-shrink-0 p-3">
                <img
                  src="./images/Group 6482.png"
                  alt="Easy Upload"
                  className="h-10 w-10"
                />
              </div>
              <div className="ml-4">
                <h3 className="text-white text-lg font-semibold">
                  Easy Upload For Your Own Assets
                </h3>
                <p className="text-gray-400 text-sm">
                  Upload Your Photo Or Logo On Our Dashboard, Then Drag And Drop
                  Into Your Resume With Ease.
                </p>
              </div>
            </div>
          </div>

         
          <div>
            <Link to="/careerCraft">
            <button className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 border border-transparent text-xl rounded-xl shadow-sm text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 transform hover:scale-105">
              Create Cover Letter ✨
            </button>
            </Link>
            
          </div>
        </motion.div>

       
        <motion.div
          className="lg:w-1/2 p-4 lg:pl-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="aspect-w-16 aspect-h-9 sm:aspect-h-10 lg:aspect-none h-full w-full">
            <img
              src="./images/women_working.png"
              alt="Woman working on a resume"
              className="object-cover w-[499px] h-[490px] rounded-[52px]"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CreateResumeSection;
