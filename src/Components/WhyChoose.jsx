import React from "react";
import { motion } from "framer-motion";

const FEATURES = [
  {
    title: "New, Professional Design",
    desc:
      "Choose From A Wide Range Of Styles For Every Job Level And Type. From Fun And Creative To Simple And Modern. There's A Perfect Design For Everyone.",
    img: "/images/card1.jpg",
  },
  {
    title: "ATS-Friendly",
    desc:
      "Employers Use Applicant Tracking Systems (ATS) To Filter Out Candidates. With Our Templates, Be Confident Knowing That Your ATS-Friendly Resume Will Reach The Hiring Manager Successfully.",
    img: "/images/card2.png",
  },
  {
    title: "AI-Powered Content",
    desc:
      "Get AI-Generated Content Suggestions For Your Resume Based On Your Previous Roles. Revise, Edit, And Have Resumes Reviewed By Our Career Experts For Maximum Impact.",
    img: "/images/card3.png",
  },
  {
    title: "Matching Cover Letter",
    desc:
      "Our Resume Creator Provides Detailed Tips And Advice Throughout The Process, With Customer Support Ready To Assist You Anytime.",
    img: "/images/card4.png",
  },
  {
    title: "Unlimited Resumes",
    desc:
      "Make And Edit Unlimited Resumes, Experiment With Multiple Templates And Download Your Resumes In Various File Formats.",
    img: "/images/card5.png",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] },
  },
};

export default function WhyChoose() {
  return (
    <section className="w-full flex justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full">
        <h1 className="text-center text-2xl font-bold mb-8">
          Why Use Our Online Resume Builder
        </h1>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.12 }}
          className="flex flex-col"
        >
          {FEATURES.map((f) => (
            <motion.article
              key={f.title}
              variants={cardVariant}
              whileHover={{ scale: 1.01 }}
              className="relative mb-8"
            >
              
              <div className="rounded-2xl p-[2px] bg-gradient-to-r from-[#ff6b9a] via-[#ff5670] to-[#7c3aed] shadow-[0_10px_30px_rgba(124,58,237,0.15)]">
                <div className="relative overflow-hidden rounded-xl bg-[#0a0f18] p-6 md:p-8 grid md:grid-cols-2 items-center gap-6">
                
                  <div className="absolute -left-10 -top-10 w-40 h-40 rounded-full blur-3xl opacity-10 bg-gradient-to-r from-pink-500 to-rose-500 pointer-events-none"></div>

                 
                  <div>
                    <span className="inline-block text-[11px] font-semibold tracking-wide text-white border border-orange-300 px-3 py-1 rounded-full">
                      Contents
                    </span>

                    <h3 className="mt-4 text-white text-xl font-semibold leading-snug">
                      {f.title}
                    </h3>

                    <p className="mt-3 text-sm md:text-base text-gray-300 leading-relaxed">
                      {f.desc}
                    </p>
                  </div>

                  
                  <div className="flex justify-center md:justify-end">
                    <motion.div
                      className="relative w-full md:w-56 h-40 md:h-36 rounded-lg overflow-hidden flex items-center justify-center bg-gradient-to-tr from-white/5 to-white/10 p-2"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      whileHover={{ rotate: 1.5 }}
                    >
                     
                      <div className="w-full h-full rounded-md overflow-hidden bg-[rgba(255,255,255,0.03)] border border-white/10">
                        <img
                          src={f.img}
                          alt={f.title}
                          className="w-full h-full object-cover block"
                          onError={(e) => {
                            e.currentTarget.src = "/images/feature-placeholder.jpg";
                          }}
                        />
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

       
        <div className="mt-2 text-center text-xs text-gray-500">&nbsp;</div>
      </div>
    </section>
  );
}
