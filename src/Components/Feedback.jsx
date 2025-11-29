import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const feedbacks = [
  {
    id: 1,
    name: "Alicia Sierraa",
    role: "Wealth AI Student",
    avatar: "https://i.pravatar.cc/100?img=5",
    text:
      "Lorem ipsum dolor sit amet consectetur. Arcu elit leo ipsum varius adipiscing cursus et sodales nunc. Venenatis id tortor phasellus in euismod sapien dolor nulla. Nulla ullamcorper lacus ut in eu. Aenean nulla non fames laoreet nulla.",
  },
  {
    id: 2,
    name: "Marcus Reyn",
    role: "Product Designer",
    avatar: "https://i.pravatar.cc/100?img=12",
    text:
      "I loved how simple and clean the flow was. The UI felt premium and the animation details made the experience delightful. Highly recommend to teams looking for a polished feedback component.",
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Growth Marketer",
    avatar: "https://i.pravatar.cc/100?img=32",
    text:
      "This component helped us present testimonials in a modern way. The responsive behavior is perfect for both mobile and desktop, and the autoplay timing feels natural.",
  },
];

export default function Feedback() {
  const [current, setCurrent] = useState(0);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    function onResize() {
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const visibleCount = windowWidth >= 768 ? 2 : 1;

  useEffect(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (!isPaused) {
      timerRef.current = setInterval(() => {
        setCurrent((c) => (c + 1) % feedbacks.length);
      }, 4000);
    }
    return () => clearInterval(timerRef.current);
  }, [isPaused]);

  const visibleIndices = Array.from({ length: visibleCount }).map((_, i) =>
    (current + i) % feedbacks.length
  );

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-12">
      <h2 className="text-center font-extrabold text-3xl md:text-4xl mb-8">
        Our customer Feedback
      </h2>

      <div
        className="w-full flex flex-col items-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleIndices.map((idx) => {
            const item = feedbacks[idx];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
                className="rounded-2xl p-[2px] bg-gradient-to-r from-[#ff6b4a] via-[#ff8a5c] to-[#ffbd5e] shadow-xl"
              >
                <div className="bg-white rounded-2xl p-2">
                  <div className="relative rounded-xl bg-[#1f1f1f] text-white p-6 md:p-8 min-h-[220px] flex flex-col justify-between">
                  
                    <div className="absolute -top-3 left-6">
                      <div className="w-16 h-2 rounded-full" style={{ background: 'linear-gradient(90deg,#ff7a59,#ffbd5e)' }} />
                    </div>

                    <p className="text-[13px] md:text-sm leading-relaxed text-[#e6e6e6]">
                      {item.text}
                    </p>

                    <div className="flex items-center gap-3 mt-6">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-12 h-12 rounded-full border-2 border-white shadow-md"
                      />
                      <div>
                        <div className="font-semibold text-sm md:text-base">{item.name}</div>
                        <div className="text-[12px] text-[#c7c7c7]">{item.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

       
        <div className="mt-8 flex items-center gap-3">
          {feedbacks.map((_, i) => {
            const active = i === current;
            return (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Go to feedback ${i + 1}`}
                className="w-10 h-4 rounded-full flex items-center justify-center focus:outline-none"
              >
                <div className="w-full h-2 rounded-full transition-all duration-300">
                  {active ? (
                    <div className="w-full h-2 rounded-full" style={{ background: 'linear-gradient(90deg,#ff7a59,#ffbd5e)' }} />
                  ) : (
                    <div className="w-full h-2 rounded-full bg-gray-300" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
