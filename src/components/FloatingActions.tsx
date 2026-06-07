import React from "react";
import { Phone } from "lucide-react";

export const FloatingActions: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-4 items-center pointer-events-auto">
      {/* 1. Phone Call Action */}
      <a
        href="tel:+918778589938"
        className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-slate-900 border border-brandBlue/30 text-brandCyan hover:text-white hover:bg-brandBlue hover:border-brandBlue transition-all duration-300 shadow-[0_4px_15px_rgba(0,102,255,0.3)]"
        aria-label="Call GotoPeak Technologies"
      >
        {/* Glowing pulse ring */}
        <div className="absolute inset-0 rounded-full border border-brandBlue/40 animate-ping opacity-60 scale-125" />
        <Phone className="w-5 h-5 relative z-10 group-hover:rotate-12 transition-transform duration-300" />
      </a>

      {/* 2. WhatsApp Chat Action */}
      <a
        href="https://wa.me/918778589938"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-600 text-white hover:bg-emerald-500 transition-all duration-300 shadow-[0_6px_20px_rgba(16,185,129,0.4)]"
        aria-label="Chat with GotoPeak Technologies on WhatsApp"
      >
        {/* Glowing green pulse ring */}
        <div className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-40 scale-110" />
        
        {/* SVG WhatsApp Icon for premium details */}
        <svg
          className="w-7 h-7 fill-current"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.758.459 3.475 1.33 4.989L2 22l5.139-1.348c1.472.802 3.125 1.226 4.861 1.226 5.507 0 9.989-4.482 9.989-9.989 0-5.507-4.482-9.989-9.989-9.989zm5.955 14.18c-.246.694-1.2 1.258-1.649 1.334-.413.07-.95.093-1.528-.093-.346-.112-.782-.265-1.378-.518-2.529-1.077-4.17-3.66-4.296-3.83-.127-.17-.923-1.229-.923-2.348 0-1.12.583-1.67.795-1.892.212-.222.466-.277.62-.277.153 0 .306.002.438.008.14.007.327-.054.512.392.19.458.647 1.579.704 1.696.057.117.095.253.018.406-.077.153-.117.246-.233.382-.116.136-.245.305-.35.409-.116.115-.238.24-.103.472.136.232.604.997 1.296 1.613.892.795 1.644 1.04 1.876 1.157.232.116.368.098.503-.058.136-.156.586-.684.743-.917.157-.233.313-.195.528-.117.215.078 1.362.643 1.597.76.236.118.392.176.45.275.058.099.058.575-.188 1.269z" />
        </svg>
      </a>
    </div>
  );
};
