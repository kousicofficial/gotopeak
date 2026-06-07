import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [textState, setTextState] = useState<"welcome" | "letsgo" | "fade">("welcome");

  useEffect(() => {
    // Stage 1: "Welcome" (0 - 1.5s)
    // Stage 2: "Let's Go To Peak" (1.5s - 3.2s)
    // Stage 3: Complete & Transition (3.5s)
    const textTimer1 = setTimeout(() => {
      setTextState("letsgo");
    }, 1600);

    const completeTimer = setTimeout(() => {
      setTextState("fade");
    }, 3200);

    const endTimer = setTimeout(() => {
      onComplete();
    }, 3600);

    return () => {
      clearTimeout(textTimer1);
      clearTimeout(completeTimer);
      clearTimeout(endTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {textState !== "fade" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Subtle glowing radial background lights */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-brandBlue/10 blur-[100px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute w-[300px] h-[300px] rounded-full bg-brandCyan/10 blur-[80px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

          {/* Central Logo & Graph Arrow Animation */}
          <div className="relative mb-8 flex flex-col items-center justify-center">
            {/* Background Grid Accent */}
            <div className="absolute w-40 h-40 border border-white/5 grid grid-cols-4 grid-rows-4 opacity-30">
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className="border-[0.5px] border-white/10" />
              ))}
            </div>

            {/* SVG Graph Arrow matching the company logo theme */}
            <svg
              width="120"
              height="120"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative z-10"
            >
              {/* Grid Lines */}
              <line x1="10" y1="90" x2="90" y2="90" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeLinecap="round" />
              <line x1="10" y1="10" x2="10" y2="90" stroke="rgba(255,255,255,0.15)" strokeWidth="2" strokeLinecap="round" />
              
              {/* Upward Growing Arrow Curve */}
              <motion.path
                d="M 10 90 Q 35 75 55 45 T 90 15"
                stroke="url(#loaderGrad)"
                strokeWidth="6"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.2, ease: "easeInOut" }}
              />

              {/* Glowing Dot moving at the tip */}
              <motion.circle
                cx="90"
                cy="15"
                r="5"
                fill="#00F0FF"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: [0, 1, 1], scale: [0, 1.5, 1] }}
                transition={{ delay: 1.8, duration: 0.5 }}
                className="shadow-[0_0_15px_#00F0FF]"
              />

              {/* Arrow tip lines */}
              <motion.path
                d="M 75 15 H 90 V 30"
                stroke="#00F0FF"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.9, duration: 0.4 }}
              />

              <defs>
                <linearGradient id="loaderGrad" x1="0" y1="100" x2="100" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0066FF" />
                  <stop offset="100%" stopColor="#00F0FF" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing ring under logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1.2, opacity: [0, 0.4, 0.2] }}
              transition={{ delay: 1.2, duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
              className="absolute w-24 h-24 rounded-full border-2 border-brandCyan/30 blur-sm"
            />
          </div>

          {/* Morphing Text Container */}
          <div className="h-12 flex items-center justify-center text-center relative">
            <AnimatePresence mode="wait">
              {textState === "welcome" && (
                <motion.h1
                  key="welcome-txt"
                  initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -15, filter: "blur(5px)" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="text-2xl md:text-3xl font-light tracking-[0.2em] uppercase text-white font-sans"
                >
                  Welcome
                </motion.h1>
              )}

              {textState === "letsgo" && (
                <motion.h1
                  key="letsgo-txt"
                  initial={{ opacity: 0, y: 15, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="text-3xl md:text-4xl font-extrabold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-brandCyan to-brandBlue font-sans"
                >
                  Let's Go To Peak
                </motion.h1>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
