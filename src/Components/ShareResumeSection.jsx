import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const ShareResumeSection = () => {
    return (
        <div className="flex justify-center items-center py-8">
            <div className="bg-[#1f1f1f] rounded-[52px] shadow-xl overflow-hidden flex px-3 py-2 flex-col lg:flex-row lg:gap-x-18 max-w-6xl w-full">
                
               
                <motion.div
                    className="p-4"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                >
                    <div className="aspect-w-16 aspect-h-9 sm:aspect-h-10 lg:aspect-none">
                        <img
                            src="./images/men_working.png"
                            alt="Interview"
                            className="object-cover w-[476px] h-[465px] rounded-[52px] mx-auto"
                        />
                    </div>
                </motion.div>

               
                <motion.div
                    className="lg:w-1/2 p-8 lg:p-6 flex flex-col justify-center"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
                >
                    <h2 className="text-white sm:text-5xl mb-8 font-extralight">
                        Share Your Resume Your Way
                    </h2>

                    <div className="space-y-6 mb-8">
                       
                        <div className="flex items-start">
                            <div className="flex-shrink-0 p-3">
                                <img
                                    src="./images/Group 6444.png"
                                    alt="Download In Your Format Of Choice"
                                    className="h-10 w-10"
                                />
                            </div>
                            <div className="ml-4">
                                <h3 className="text-white text-lg font-semibold">Download In Your Format Of Choice</h3>
                                <p className="text-gray-400 text-sm">
                                    Export Your Resume In PDF, JPEG, Or PNG And Email Directly From Our Platform.
                                </p>
                            </div>
                        </div>

                    
                        <div className="flex items-start">
                            <div className="flex-shrink-0 p-3">
                                <img
                                    src="./images/Group 6445 (1).png"
                                    alt="Send A Viewable Link"
                                    className="h-10 w-10"
                                />
                            </div>
                            <div className="ml-4">
                                <h3 className="text-white text-lg font-semibold">Send A Viewable Link</h3>
                                <p className="text-gray-400 text-sm">
                                    Easily Send A Viewable Link Of Your Resume To Your Prospective Employer.
                                </p>
                            </div>
                        </div>

                      
                        <div className="flex items-start">
                            <div className="flex-shrink-0 p-3">
                                <img
                                    src="./images/Group 6447.png"
                                    alt="Showcase Your CV On Your Personal Website"
                                    className="h-10 w-10"
                                />
                            </div>
                            <div className="ml-4">
                                <h3 className="text-white text-lg font-semibold">Showcase Your CV On Your Personal Website</h3>
                                <p className="text-gray-400 text-sm">
                                    Embed On Your Personal Site Or Start A Free, One-Page Canva Site For Your Professional Portfolio.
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
            </div>
        </div>
    );
};

export default ShareResumeSection;
