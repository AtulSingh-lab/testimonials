import React from "react";
import { agencyClients } from "../data/agencyData";

const InfiniteCardDeck = () => {
  // We duplicate the data 3 times to ensure the loop is seamless on huge screens
  // and there is never a visual gap.
  const marqueeData = [...agencyClients, ...agencyClients, ...agencyClients];

  return (
    <div className="w-full bg-white py-24 overflow-hidden font-sans">
      

      {/* MARQUEE CONTAINER */}
      <div className="relative w-full">
        
        {/* GRADIENTS (Optional: Fades the edges) */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none" />

        {/* SCROLLING TRACK */}
        {/* 'group' allows us to pause animation on hover */}
        <div className="flex w-max animate-infinite-scroll group hover:[animation-play-state:paused] py-10">
          
          {marqueeData.map((client, index) => (
            <DeckCard 
              key={`${client.id}-${index}`} 
              data={client} 
            />
          ))}

        </div>
      </div>

      {/* CSS FOR ANIMATION (Drop-in style) */}
      <style>{`
        @keyframes infinite-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); } /* Move half way because we doubled data */
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 40s linear infinite;
        }
      `}</style>
    </div>
  );
};

// --- THE CARD COMPONENT ---
const DeckCard = ({ data }) => {
  const Icon = data.icon;

  return (
    <div
      className={`
        relative shrink-0 
        w-[260px] h-[380px] md:w-[280px] md:h-[400px] 
        rounded-3xl p-8 
        flex flex-col justify-between 
        shadow-lg transition-transform duration-300
        hover:scale-105 hover:z-30 hover:shadow-2xl
        ${data.rotation} /* Applies the tilt */
      `}
      style={{
        backgroundColor: data.color,
        color: data.textColor,
        marginRight: "-20px", // NEGATIVE MARGIN: Creates the overlapping "Fan" effect
      }}
    >
      {/* --- CONTENT (Z-Index 10) --- */}
      <div className="relative z-10 flex flex-col h-full">
        
        {/* LOGO & NAME */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg border border-white/10">
            <Icon size={24} />
          </div>
          <h3 className="font-bold text-xl leading-none">{data.company}</h3>
        </div>

        {/* DIVIDER LINE */}
        <div className="w-full h-[1px] bg-current opacity-20 mb-6" />

        {/* DESCRIPTION */}
        <p className="font-medium text-lg leading-snug opacity-90">
          {data.description}
        </p>

        {/* BOTTOM TAG */}
        <div className="mt-auto pt-4">
          <span className="inline-block px-3 py-1 rounded-full bg-black/10 text-xs font-bold uppercase tracking-wider backdrop-blur-md">
            Success Story
          </span>
        </div>
      </div>

      {/* --- WATERMARK LOGO (Bottom Right, Huge) --- */}
      <div 
        className="absolute -bottom-8 -right-8 opacity-10 mix-blend-overlay pointer-events-none"
        style={{ transform: "rotate(-15deg)" }}
      >
        <Icon size={220} strokeWidth={1.5} />
      </div>

    </div>
  );
};

export default InfiniteCardDeck;