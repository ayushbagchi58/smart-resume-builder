import React from 'react';

const PriceLast = () => {
    const plans = [
        {
            name: 'Free',
            buttonText: 'Sign Up',
            buttonClasses: 'text-orange-400 border-orange-400',
            templates: {
                resume: '4',
                coverLetter: '4',
                website: '1',
            },
            writing: {
                aiChecker: false,
                prewrittenPhrases: false,
                aiWriter: false,
                samples: '1,500+',
            },
            customization: {
                designColors: 'limited',
                fonts: '2',
                icons: '6',
            },
            extras: {
                prioritySupport: false,
            },
        },
        {
            name: 'Lite',
            buttonText: 'Go Lite',
            buttonClasses: 'text-orange-400 border-orange-400',
            templates: {
                resume: '1080p',
                coverLetter: 'unlimited',
                website: 'unlimited',
            },
            writing: {
                aiChecker: true,
                prewrittenPhrases: true,
                aiWriter: true,
                samples: '1,500+',
            },
            customization: {
                designColors: 'unlimited',
                fonts: '26',
                icons: '200+ custom icons',
            },
            extras: {
                prioritySupport: true,
            },
        },
        {
            name: 'Pro',
            buttonText: 'Go Pro',
            buttonClasses: '', 
            templates: {
                resume: '4k',
                coverLetter: 'unlimited',
                website: 'unlimited',
            },
            writing: {
                aiChecker: true,
                prewrittenPhrases: true,
                aiWriter: true,
                samples: '1,500+',
            },
            customization: {
                designColors: 'unlimited',
                fonts: '26',
                icons: '300+ custom icons',
            },
            extras: {
                prioritySupport: true,
            },
        },
    ];

    const FeatureIcon = ({ isAvailable }) => (
        <div className="flex justify-center items-center h-full">
            {isAvailable ? (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                </svg>
            ) : (
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            )}
        </div>
    );

    const FeatureRow = ({ label, featureKey, section }) => (
        <div className="flex flex-col sm:flex-row text-sm text-gray-300">
            <div className="w-full sm:w-2/5 p-2 sm:p-3">{label}</div>
            {plans.map((plan) => (
                <div key={plan.name} className="w-full sm:w-1/5 p-2 sm:p-3 text-center">
                    {typeof plan[section][featureKey] === 'boolean' ? (
                        <FeatureIcon isAvailable={plan[section][featureKey]} />
                    ) : (
                        plan[section][featureKey]
                    )}
                </div>
            ))}
        </div>
    );

    const SectionHeader = ({ title }) => (
        <div className="flex flex-col sm:flex-row items-center py-3 mt-4 text-white font-semibold uppercase tracking-wider text-base">
            <div className="w-full sm:w-2/5 px-3">{title}</div>
            {(title === 'Resume writing' || title === 'Customization' || title === 'Extras') ? (
                <div className="w-full sm:w-3/5 border-b border-gray-700 mt-2 sm:mt-0"></div>
            ) : (
                <div className="w-full sm:w-3/5"></div>
            )}
        </div>
    );

    return (
        <div className="min-h-screen flex justify-center items-center font-inter p-4">
            <script src="https://cdn.tailwindcss.com"></script>
            <style>{`
                .font-inter { font-family: 'Inter', sans-serif; }
            `}</style>
            <div className="w-full max-w-4xl bg-[#1f1f1f] rounded-3xl shadow-2xl p-4 sm:p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-6">
                    Compare plans and choose the one that suits you
                </h2>

                <div className="overflow-x-auto">
                    <div className="min-w-[700px]">
                        <div className="flex flex-col sm:flex-row text-white font-medium text-lg mb-2 sm:mb-4">
                            <div className="w-full sm:w-2/5 p-2 sm:p-3"></div>
                            {plans.map((plan) => (
                                <div key={plan.name} className="w-full sm:w-1/5 p-2 sm:p-3 text-center">
                                    <div className="text-xl font-bold mb-2">{plan.name}</div>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row text-white font-semibold uppercase tracking-wider text-base items-center">
                            <div className="w-full sm:w-2/5 px-3 py-2 sm:py-0">Templates</div>
                            {plans.map((plan) => (
                                <div key={plan.name} className="w-full sm:w-1/5 p-2 sm:p-3 text-center">
                                    <button
                                        className={`px-4 py-2 text-sm font-thin rounded-lg border transition duration-150 ease-in-out hover:scale-[1.02] active:scale-[0.98] ${
                                            plan.name === 'Pro'
                                                ? 'inline-flex items-center bg-gradient-to-r from-orange-500 to-pink-500 text-white hover:from-orange-600 hover:to-pink-600 shadow-sm'
                                                : plan.buttonClasses + ' hover:bg-orange-400/10'
                                        }`}
                                    >
                                        {plan.buttonText}
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div>
                            <FeatureRow label="Resume templates" featureKey="resume" section="templates" />
                            <FeatureRow label="Cover letter templates" featureKey="coverLetter" section="templates" />
                            <FeatureRow label="Personal website templates" featureKey="website" section="templates" />
                        </div>

                        <SectionHeader title="Resume writing" />
                        <div>
                            <FeatureRow label="AI Resume Checker" featureKey="aiChecker" section="writing" />
                            <FeatureRow label="Pre-written Phrases" featureKey="prewrittenPhrases" section="writing" />
                            <FeatureRow label="AI Resume & Cover Letter Writer" featureKey="aiWriter" section="writing" />
                            <FeatureRow label="Resume & Cover Letter Samples" featureKey="samples" section="writing" />
                        </div>

                        <SectionHeader title="Customization" />
                        <div>
                            <FeatureRow label="Design & Colors" featureKey="designColors" section="customization" />
                            <FeatureRow label="Fonts & Typefaces" featureKey="fonts" section="customization" />
                            <FeatureRow label="Icons & Charts" featureKey="icons" section="customization" />
                        </div>

                        <SectionHeader title="Extras" />
                        <div className="pb-2">
                            <FeatureRow label="Priority Support" featureKey="prioritySupport" section="extras" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PriceLast;