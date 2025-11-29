import React from 'react';


const HowItWorksSection = () => {
   
    const STEPS = [
        {
            number: 1,
            title: 'Select a template.',
            description: 'Choose from 15 modern templates for any profession or style.',
            imagePath: '/images/temp6.webp', 
            tilt: '-rotate-3', 
        },
        {
            number: 2,
            title: 'Add Your Content',
            description: 'Upload, import, or start fresh—with AI suggestions if needed.',
            imagePath: '/images/temp7.webp',
            tilt: 'rotate-0',
        },
        {
            number: 3,
            title: 'Customize Your Design',
            description: 'Tweak colors, fonts, layout, and sections to fit your story.',
            imagePath: '/images/temp8.webp',
            tilt: 'rotate-0',
        },
        {
            number: 4,
            title: 'Optimize & Download',
            description: 'Polish with our ATS checker, then download as PDF or TXT.',
            imagePath: '/images/temp9.webp',
            tilt: 'rotate-0',
        },
    ];

   
    const NumberCircle = ({ number }) => (
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 p-[14px] shadow-lg transition duration-300 hover:scale-105">
            <div className="flex items-center justify-center w-full h-full rounded-full bg-white text-black text-2xl font-bold">
                {number}
            </div>
        </div>
    );

   
    const StepCard = ({ step }) => {
        return (
            <div className="flex flex-col items-center text-center p-4">
                
                <div className="relative mb-12">
                    <div
                        className={`
              w-[200px] h-[280px] bg-white text-gray-800 
              rounded-xl shadow-2xl transition duration-500 hover:shadow-red-800/50 
              transform origin-bottom overflow-hidden ${step.tilt}
            `}
                        style={{
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)'
                        }}
                    >
                      
                        <img
                            src={step.imagePath}
                            alt={step.title}
                            className="w-full h-full object-cover rounded-xl"
                        />
                    </div>

                  
                    <div className="absolute left-1/2 transform mt-8 -translate-x-1/2">
                        <NumberCircle number={step.number} />
                    </div>
                </div>

               
                <div className="mt-8 pt-4">
                    <h3 className="text-2xl font-semibold mb-2 mt-8 text-white">
                        {step.title}
                    </h3>
                    <p className="text-gray-400 mt-4 max-w-xs px-2">
                        {step.description}
                    </p>
                </div>
            </div>
        );
    };

    return (
       
        <div className="min-h-screen bg-[#1f1f1f] text-white font-sans flex flex-col items-center py-16 px-4 sm:px-6 lg:px-8">

          
            <h2 className="text-4xl sm:text-5xl font-semibold mb-20">
                How it works
            </h2>

            
            <div className="w-full max-w-7xl">
                <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                    {STEPS.map((step) => (
                        <StepCard key={step.number} step={step} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HowItWorksSection;