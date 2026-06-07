import React from "react";
import { motion } from "framer-motion";
import { Sparkles, CalendarRange, ArrowRight } from "lucide-react";

export const CTA: React.FC = () => {
  return (
    <section className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background glowing elements */}
      <div className="absolute w-[600px] h-[600px] rounded-full bg-brandBlue/10 blur-[130px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Curved premium gradient wrapper */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-3xl md:rounded-[40px] overflow-hidden bg-slate-900 border border-white/5 py-16 md:py-24 px-8 md:px-16 text-center shadow-2xl flex flex-col items-center justify-center"
        >
          {/* Internal gradient mesh background */}
          <div className="absolute inset-0 bg-gradient-to-br from-brandBlue/30 via-slate-950/80 to-brandCyan/10 z-0 pointer-events-none" />
          <div className="absolute inset-0 grid-bg-overlay opacity-10 z-0 pointer-events-none" />

          {/* Glowing orbital ring */}
          <div className="absolute w-[400px] h-[400px] rounded-full border border-brandCyan/20 blur-sm z-0 pointer-events-none top-[-20%] left-[-10%]" />
          <div className="absolute w-[300px] h-[300px] rounded-full border border-brandBlue/20 blur-md z-0 pointer-events-none bottom-[-20%] right-[-10%]" />

          {/* Badge */}
          <div className="relative z-10 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/10 bg-slate-950/50 backdrop-blur-sm mb-6 text-xs font-semibold uppercase tracking-widest text-brandCyan">
            <Sparkles className="w-3.5 h-3.5" />
            Empowering Digital Peaks
          </div>

          {/* Headline */}
          <h2 className="relative z-10 text-3xl sm:text-4xl md:text-6xl font-black tracking-tight text-white mb-6 max-w-3xl leading-[1.1] font-sans">
            Ready To Take Your Business <br />
            To <span className="text-transparent bg-clip-text bg-gradient-to-r from-brandCyan to-white">The Peak?</span>
          </h2>

          {/* Subtext */}
          <p className="relative z-10 text-slate-300 font-light max-w-xl mx-auto mb-10 leading-relaxed text-sm sm:text-base">
            Book a free 30-minute discovery call with our tech strategists. We will evaluate your operations and design a premium software plan.
          </p>

          {/* Actions */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <a
              href="https://wa.me/918778589938"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-2.5 w-full sm:w-auto px-8 py-4 rounded-full font-bold uppercase tracking-wider text-sm text-slate-950 bg-white hover:bg-brandCyan shadow-[0_4px_25px_rgba(255,255,255,0.25)] hover:shadow-[0_4px_30px_rgba(0,240,255,0.5)] transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <CalendarRange className="w-4 h-4" />
              Book Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
