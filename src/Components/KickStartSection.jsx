import React from 'react';
import { Sparkles, FileText, Map, CheckCircle, Mail, Gift } from 'lucide-react';

const FeatureCard = ({ icon, title, description, badge }) => (
  <div className="p-6 rounded-xl bg-[#FFFFFF47] text-white flex flex-col justify-start h-full">
    <div className="flex items-center justify-between">
      {icon && <icon className="text-orange-400 w-5 h-5 mb-2" />}
      {badge && (
        <div className="w-8 h-8 rounded-full bg-red-500 text-sm font-bold flex items-center justify-center text-white -mt-1 -mr-1">
          {badge}
        </div>
      )}
    </div>
    <h3 className="text-lg font-bold mb-2 leading-tight">{title}</h3>
    <p className="text-gray-300 text-sm leading-snug">{description}</p>
  </div>
);

const KickStartSection = () => {
  return (
    <div className="bg-[#1f1f1f] font-sans min-h-screen p-8 lg:p-16">
      <div className="flex flex-col lg:flex-row gap-12">
    
        <div className="lg:w-1/2 text-white lg:sticky lg:top-8 self-start">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Packed with features.
            <br />
            Unparalleled value.
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mt-6">
            Access more career opportunities
            <br className="hidden md:inline" /> with <span className="font-bold">Kickresume Premium</span>.
          </p>
        </div>

       
        <div className="lg:w-1/2 self-start grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-min">
          <FeatureCard
            icon={Sparkles}
            title="AI Writer"
            description="Quickly generate formal phrases and summaries. Sound professional, faster."
          />
          <FeatureCard
            icon={FileText}
            title="40 Customizable Resume Templates"
            description="All resume and cover letter templates are highly customizable, and designed by a team."
          />
          <FeatureCard
            icon={Map}
            title="Career Map"
            description="Explore your options, plan the next move, and visualize potential path with a personalized career map."
          />
          <FeatureCard
            icon={CheckCircle}
            title="ATS Resume Checker"
            description="Tick every box and make sure your resume is never filtered out by the hiring software."
            badge="68"
          />
          <FeatureCard
            icon={Mail}
            title="40 Matching Cover Letter Templates"
            description="Get inspired by resume and cover letter example that helped real people land jobs."
          />
          <FeatureCard
            icon={Gift}
            title="Premium Vouchers for Friends"
            description="Surprise your loved ones with exclusive deals and special rewards"
          />
        </div>
      </div>
    </div>
  );
};

export default KickStartSection;