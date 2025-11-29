import React from 'react';
import { motion } from 'framer-motion';

const CoverLetterTestimonials = () => {
    const templates = [
        { id: 1, title: 'Graphics Designer', profileImage: './images/Mask group (86).png' },
        { id: 2, title: 'Marketing Manager', profileImage: './images/Mask group (87).png' },
        { id: 3, title: 'Marketing Manager', profileImage: './images/Mask group (88).png' },
        { id: 4, title: 'Marketing Manager', profileImage: './images/Mask group (89).png' },
        { id: 5, title: 'Marketing Manager', profileImage: './images/Mask group (90).png' },
        { id: 6, title: 'Marketing Manager', profileImage: './images/Mask group (91).png' },
        { id: 7, title: 'Marketing Manager', profileImage: './images/Mask group (92).png' },
        { id: 8, title: 'Marketing Manager', profileImage: './images/Mask group (93).png' },
    ];

    return (
        <div className="bg-gray-900 text-white min-h-screen py-8 px-4 sm:px-6 lg:px-8">
          
            <motion.div
                className="text-center mb-12"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
            >
                <h1 className="text-4xl sm:text-4xl font-semibold tracking-tight">
                    Pixel perfect cover letter templates.
                </h1>
                <p className="mt-4">
                    There are no wrong options. No matter which template you choose, your cover letter will make an impression.
                </p>
            </motion.div>

         
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-20">
                {templates.map((template, index) => (
                    <motion.div
                        key={template.id}
                        className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-lg"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
                    >
                        <img
                            src={template.profileImage}
                            alt={`Cover letter template for a ${template.title}`}
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </motion.div>
                ))}
            </div>

        
            <motion.div
                className="flex justify-center mt-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            >
          
             <button
                    className="w-full sm:w-auto inline-flex rounded-xl items-center px-6 py-4 border border-transparent text-xl shadow-sm text-white bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 transition-all duration-300 transform hover:scale-105"
                >
                    Browse All template ✨
                </button>
             
                
            </motion.div>
        </div>
    );
};

export default CoverLetterTestimonials;
