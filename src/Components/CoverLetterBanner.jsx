import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const CoverLetterBanner = () => {
    return (
        <div className="max-w-6xl mx-auto rounded-lg my-10 bg-white">
            <div className="flex flex-col md:flex-row items-center">
                
               
                <motion.div
                    className="md:w-1/2 w-full relative"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <div
                        className="relative overflow-hidden w-full"
                        style={{ height: '384px', borderTopLeftRadius: '24px', borderBottomLeftRadius: '24px' }}
                    >
                        <video
                            className="w-full h-full object-cover"
                            controls
                            autoPlay
                            loop
                            muted
                            poster="/path/to/your/video-thumbnail.jpg"
                        >
                            <source src={"./video/coverVideo.mp4"} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    </div>
                </motion.div>

              
                <motion.div
                    className="md:w-1/2 w-full md:pl-18"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                >
                    <h1 className="text-4xl md:text-5xl font-medium text-gray-900 mb-4 leading-tight">
                        Write a Letter Like a Professional!
                    </h1>
                    <p className="text-lg mb-15">
                        Want to see how it works? Click play for a step-by-step look at how to turn a blank page into a polished, interview-winning letter using our cover letter generator, customizable templates, and expert tips.
                    </p>

                   <Link to="/careerCraft">
                   <button
                        className="px-6 py-4 text-xl rounded-lg shadow-xl text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 transform hover:scale-105"
                    >
                        Build Cover Letter ✨
                    </button>
                   </Link>
                    
                </motion.div>
            </div>
        </div>
    );
};

export default CoverLetterBanner;
