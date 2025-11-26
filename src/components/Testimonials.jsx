import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Linkedin, Quote, Command } from "lucide-react";
import { testimonials } from "../data/testimonialData";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    
    if (!isPaused) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [isPaused]);

  return (
    <section className="min-h-screen bg-[#F2F2F2] flex flex-col items-center justify-center py-12 md:py-24 px-4 font-sans overflow-hidden">
      
    

      <div 
        className="relative w-full max-w-[340px] md:max-w-[420px] h-[450px] md:h-[500px] flex items-center justify-center perspective-1000"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)} 
        onTouchEnd={() => setIsPaused(false)}
      >
        <AnimatePresence mode="popLayout">
          <BadgeCard 
            key={testimonials[currentIndex].id} 
            data={testimonials[currentIndex]} 
          />
        </AnimatePresence>
      </div>

      
      <div className="flex gap-2 mt-8">
        {testimonials.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-8 bg-gray-800" : "w-2 bg-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
};


const BadgeCard = ({ data }) => {
  return (
    <motion.div
      layout
      
      initial={{ x: 50, opacity: 0, rotate: 5, scale: 0.9 }}
      animate={{ x: 0, opacity: 1, rotate: 0, scale: 1 }}
      exit={{ x: -50, opacity: 0, rotate: -5, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      
      
      className="absolute top-0 w-full h-full bg-white rounded-[2rem] md:rounded-[2.5rem] p-6 md:p-8 shadow-2xl border border-gray-100 flex flex-col justify-between"
      style={{
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
        transformStyle: "preserve-3d",
      }}
    >
     
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 md:w-24 h-6 bg-[#F2F2F2] rounded-full border border-gray-200 z-10" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 md:w-16 h-2 bg-gray-300 rounded-b-lg opacity-20" />

      
      <div className="flex items-center gap-3 mb-4 mt-2">
        <div className="w-8 h-8 rounded-full bg-gray-900 flex items-center justify-center text-white">
           <Command size={16} /> 
        </div>
        <span className="font-bold text-lg md:text-xl text-gray-900 tracking-tight">
          {data.companyName}
        </span>
      </div>

      
      <div className="flex-grow flex flex-col justify-start">
        <Quote className="w-5 h-5 md:w-6 md:h-6 text-gray-300 mb-2 md:mb-3 fill-current transform rotate-180" />
        <p className="text-gray-600 leading-relaxed text-sm md:text-[15px] font-medium line-clamp-[8]">
          {data.text}
        </p>
      </div>

      
      <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <img
            src={data.image}
            alt={data.name}
            className="w-9 h-9 md:w-10 md:h-10 rounded-full object-cover grayscale border border-gray-100"
          />
          <div className="flex flex-col">
            <span className="font-bold text-xs md:text-sm text-gray-900">
              {data.name}
            </span>
            <span className="text-[10px] md:text-xs text-gray-500 font-medium">
              {data.role}
            </span>
          </div>
        </div>
        
        <a 
          href={data.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer" 
          className="bg-blue-50 p-2 rounded-lg hover:bg-blue-100 transition-colors group"
        >
          <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-[#0077b5] group-hover:scale-110 transition-transform" />
        </a>
      </div>
    </motion.div>
  );
};

export default Testimonials;