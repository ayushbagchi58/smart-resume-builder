import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const skills = ["HTML", "CSS", "JavaScript", "ReactJS", "NodeJS"];
  const [activeSkills, setActiveSkills] = useState([]);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      const skill = skills[i];
      setActiveSkills((prev) => [...prev, { id: Date.now(), text: skill }]);
      i = (i + 1) % skills.length;

     
      setTimeout(() => {
        setActiveSkills((prev) => prev.slice(1));
      }, 1000);
    }, 700); 
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-orange-500 to-pink-500 text-white z-50">
      
      <div className="relative w-40 h-40 mb-6">
        <img
          src="https://media.giphy.com/media/26AHONQ79FdWZhAI0/giphy.gif"
          alt="Man writing"
          className="w-full h-full object-contain rounded-full shadow-lg"
        />

       
        <AnimatePresence>
          {activeSkills.map((skill) => (
            <motion.div
              key={skill.id}
              className="absolute text-sm font-bold"
              initial={{
                x: Math.random() * 200 - 100,
                y: Math.random() * 200 - 100,
                opacity: 0,
                scale: 1.2,
              }}
              animate={{
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.1, 
              }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              style={{
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
              }}
            >
              {skill.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      
      <h1 className="text-2xl md:text-3xl font-extrabold italic tracking-wide drop-shadow-lg mb-4">
        Build your perfect resume..
      </h1>

      
      <div className="w-48 h-1 bg-white/40 rounded-full overflow-hidden">
        <motion.div
          className="h-1 bg-white"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{
            repeat: Infinity,
            duration: 1,
            ease: "easeInOut",
          }}
        />
      </div>
    </div>
  );
}
