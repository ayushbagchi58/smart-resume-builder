import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
const CoverLetterGenerator = () => {
    return (
        <motion.div 
            className="bg-white py-10 px-4 sm:px-6 lg:px-8 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <div className="flex justify-center mb-10">
                <span
                    className="inline-flex items-center rounded-full px-4 py-1 text-sm ring-1 ring-orange-500"
                >
                    AI-Powered cover Letter Generator
                    <span className="ml-2 flex items-center justify-center h-6 w-6 rounded-full bg-gray-900 text-white">
                        <svg
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            ></path>
                        </svg>
                    </span>
                </span>
            </div>

           
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight text-gray-800">
                Cover Letter Generator:
                <br />
                Tailored Cover Letters in Seconds
            </h1>
            <p className="mt-6 max-w-4xl mx-auto text-lg">
                Tired of struggling with cover letters? Our AI-powered cover letter generator delivers personalized, ATS-friendly cover letters with just one click.
            </p>

          
            <motion.div
                className="mt-10 flex justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            >
                <Link to="/careerCraft">
                <button className="inline-flex items-center px-8 py-4 border border-transparent text-base shadow-sm text-white rounded-[12px] bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 transform hover:scale-105">
                    Create Cover Letter ✨
                </button>
                </Link>
                
            </motion.div>

           
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-16 max-w-4xl mx-auto">
                {[
                    { img: "./images/cIcons1.png", title: "ATS Friendly", desc: "No bots will stand in your way." },
                    { img: "./images/cIcons2.png", title: "Matching Templates", desc: "Your resume and cover letter fit together." },
                    { img: "./images/cIcons3.png", title: "Professional Typography", desc: "Polished look, optimal readability." }
                ].map((feature, index) => (
                    <motion.div
                        key={index}
                        className="flex flex-col items-center text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 + index * 0.2 }}
                    >
                        <div className="flex items-center justify-center h-12 w-12 rounded-full">
                            <img
                                src={feature.img}
                                alt={feature.title}
                                className="h-16 w-20"
                            />
                        </div>
                        <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
                        <p className="mt-2 text-sm">{feature.desc}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    )
}

export default CoverLetterGenerator;
