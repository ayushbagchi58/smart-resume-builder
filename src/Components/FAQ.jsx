import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const QUESTIONS = [
  {
    title: "What is resume",
    content:
      "Resume AI helps you build and optimize your resume quickly by suggesting strong phrasing, layout and tailoring for job descriptions.",
  },
  {
    title: "Is resume really free?",
    content:
      "We offer a free tier with essential features; premium features (templates, export options, advanced feedback) require a subscription.",
  },
  {
    title: "Should I Use a resume template?Can i create my own resume template?",
    content:
      "Templates speed up design and ensure ATS-friendly layouts. You can also create and save your own templates to reuse later.",
  },
  {
    title: "Which is the best resume template?",
    content:
      "The best template depends on industry and experience. Simple, well-structured templates are usually the safest for applicant tracking systems.",
  },
  {
    title: "Can you give me feedback on my resume?",
    content:
      "Yes — paste your resume or upload it and we'll provide suggestions to improve clarity, impact, and keyword-match for a role.",
  },
  {
    title: "Will my resume be mode Public?",
    content:
      "No — resumes are private by default. You may choose to make them public/shareable using a setting in your profile.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (idx) => setOpenIndex(openIndex === idx ? null : idx);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-6xl bg-[#1a1a1a] rounded-[42px] p-8 md:p-12 shadow-2xl">
      
        <div className="flex justify-center mb-6">
          <div className="rounded-full p-[1px] bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500">
            <span className="block bg-[#151515] text-white px-6 py-2 rounded-full text-sm tracking-wide">
              Common Question
            </span>
          </div>
        </div>

       
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-center text-white font-semibold leading-tight mb-10">
          Common Questions About
          <br />
          Resume AI
        </h2>

       
        <div className="mx-auto w-full md:w-3/4 lg:w-2/3 space-y-4">
          {QUESTIONS.map((q, idx) => {
            const isOpen = openIndex === idx;

            return (
              <motion.div
                layout
                key={idx}
                className={`bg-white rounded-xl shadow-sm overflow-hidden border ${
                  isOpen ? "ring-2 ring-orange-400 border-transparent" : "border-gray-200"
                }`}
              >
               
                <motion.button
                  layout
                  onClick={() => toggle(idx)}
                  className={`group w-full p-4 flex items-center justify-between text-left cursor-pointer focus:outline-none`}
                  aria-expanded={isOpen}
                  aria-controls={`panel-${idx}`}
                >
                  <span className="text-sm md:text-base lg:text-base text-gray-900">
                    {q.title}
                  </span>

                  <motion.span
                    layout
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className={`ml-4 w-10 h-10 flex items-center justify-center rounded-lg border transition-colors duration-150 ${
                      isOpen
                        ? "bg-orange-500 text-white border-transparent"
                        : "bg-white text-black border-gray-200 group-hover:border-orange-300"
                    }`}
                  >
                   
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-5 h-5"
                      aria-hidden
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </motion.span>
                </motion.button>

              
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${idx}`}
                      role="region"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28 }}
                      className="px-6 pb-5 pt-0 text-gray-700 text-sm"
                    >
                      {q.content}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

       
        <div className="h-4" />
      </div>
    </div>
  );
}
