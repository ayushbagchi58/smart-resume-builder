import React from 'react';


const FeatureItem = ({ children }) => (
    <li className="flex items-start mb-5">
      
        <span className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-[#FF4D00]">
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
            >
                <path
                    fillRule="evenodd"
                    d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.813a.75.75 0 0 0-1.061-1.06l-4.25 4.25-1.92-1.92a.75.75 0 0 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l4.75-4.75Z"
                    clipRule="evenodd"
                />
            </svg>
        </span>
        <p className="text-sm font-light leading-snug">{children}</p>
    </li>
);


const CTAButton = ({ text, styleClass, icon }) => (
    <button
        className={`py-3 px-5 rounded-lg text-2xl  transition-all duration-300 ${styleClass}`}
    >
        {text}
        {icon && <span className="ml-1 text-base leading-none">{icon}</span>}
    </button>
);


const PricingCard = ({
    title,
    description,
    price,
    pricePer,
    isRecommended = false,
    bgColor,
    textColor,
    features,
    buttonText,
    buttonStyle,
    secondaryContent,
}) => {
    const cardClasses = `p-6 md:p-8 rounded-2xl shadow-xl transition-all duration-300 flex flex-col ${bgColor} ${textColor} relative`;

    return (
        <div className={cardClasses}>
           
            {isRecommended && (
                
                <div className="absolute top-0 right-0 transform  px-4 py-1.5 rounded-lg text-xs text-white uppercase bg-[#F74D4D] tracking-wider flex items-center shadow-lg z-10">
                    <span className="text-xl leading-none mr-1">+</span> RECOMMENDED
                </div>
            )}

            <div className="text-center mb-8">
                <h3 className="text-3xl font-bold mb-5">{title}</h3>
                <p className="text-sm font-light mb-7">{description}</p>
                <div className="flex justify-center items-end my-3">
                    <span className="text-3xl  leading-none">{price}</span>
                    <span className="text-xl   ml-1 mb-1">{pricePer}</span>
                </div>
                <CTAButton text={buttonText} styleClass={buttonStyle} icon="✨" />
            </div>

          
            <div className="flex-grow">
                {secondaryContent && (
                    <p className="text-sm mt-2 mb-4 text-center">{secondaryContent}</p>
                )}
                <ul className="list-none p-0 m-0">
                    {features.map((feature, index) => (
                        <FeatureItem key={index}>{feature}</FeatureItem>
                    ))}
                </ul>
            </div>
        </div>
    );
};


const PriceTable = () => {
   
    const liteFeatures = [
        'Everything from "One Month"',
        '₹3995 in Premium gift vouchers for your friends',
        '14-day money back guarantee',
    ];

    const proFeatures = [
        'Pay ₹1677 once',
        'Everything from "One Month"',
        '₹2397 in Premium gift vouchers for your friends',
        'Some Stock Audio & Video',
        '14-day money back guarantee',
    ];

    const freeFeatures = [
        '4 basic resume templates',
        '4 matching cover letter templates',
        '1 basic website template',
        '20,000 pre-written phrases',
        '1,500+ resume examples',
        'Unlimited downloads',
    ];

    return (
        <div className="min-h-screen  flex items-center justify-center p-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-10 max-w-6xl w-full">
              
                <PricingCard
                    title="Lite"
                    description="Create scroll-stopping social videos"
                    price="$35"
                    pricePer="/Month"
                    bgColor="bg-[#DEDEDE]"
                    textColor="text-gray-800"
                    features={liteFeatures}
                    buttonText="Go Lite"
                    buttonStyle="bg-white border mt-8 border-[#FF4D00] text-[#FF4D00] hover:bg-red-50"
                />

              
                <PricingCard
                    title="Pro"
                    description="Create scroll-stopping social videos"
                    price="$35"
                    pricePer="/Month"
                    isRecommended={true}
                    bgColor="bg-[#1f1f1f]"
                    textColor="text-white"
                    features={proFeatures}
                    buttonText="Go Pro"
                    buttonStyle="bg-gradient-to-r mt-8 from-[#FF9900] to-[#FF4D00] text-white hover:opacity-90"
                    secondaryContent="everything in Lite, plus:"
                />

               
                <PricingCard
                    title="Free"
                    description="Create scroll-stopping social videos"
                    price="$0"
                    pricePer="/Month"
                    bgColor="bg-[#DEDEDE]"
                    textColor="text-gray-800"
                    features={freeFeatures}
                    buttonText="Sign Up"
                    buttonStyle="bg-white mt-8 border border-[#FF4D00] text-[#FF4D00] hover:bg-red-50"
                    secondaryContent="everything in pro, plus:"
                />
            </div>
        </div>
    );
};

export default PriceTable;