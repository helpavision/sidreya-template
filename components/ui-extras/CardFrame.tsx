import { ReactNode } from "react";
import floralTl from "../../assets/images/floral-corner-tl.png";
import floralTr from "../../assets/images/floral-corner-tr.png";
import floralBl from "../../assets/images/floral-corner-bl.png";
import floralBr from "../../assets/images/floral-corner-br.png";

interface CardFrameProps {
  children: ReactNode;
}

export function CardFrame({ children }: CardFrameProps) {
  return (
    <div className="relative w-full h-[750px] max-w-[430px] mx-auto bg-transparent overflow-hidden flex flex-col items-center justify-center p-4">
      {/* Absolute positioning for corner florals to overflow the frame slightly */}
      <img src={floralTl} alt="" className="absolute top-0 left-0 w-32 md:w-40 z-20 pointer-events-none drop-shadow-2xl" />
      <img src={floralTr} alt="" className="absolute top-0 right-0 w-32 md:w-40 z-20 pointer-events-none drop-shadow-2xl" />
      <img src={floralBl} alt="" className="absolute bottom-0 left-0 w-40 md:w-48 z-20 pointer-events-none drop-shadow-2xl" />
      <img src={floralBr} alt="" className="absolute bottom-0 right-0 w-40 md:w-48 z-20 pointer-events-none drop-shadow-2xl" />

      {/* Ornate Gold Frame Container */}
      <div className="relative w-full h-[calc(100%-2rem)] md:h-[calc(100%-3rem)] flex flex-col items-center justify-center rounded-[2rem] border-[1.5px] border-[#c9a961]/80 shadow-[inset_0_0_20px_rgba(201,169,97,0.1)] p-6 bg-[#0a0e2a] z-10 before:content-[''] before:absolute before:inset-2 before:border before:border-[#c9a961]/40 before:rounded-[1.5rem] before:pointer-events-none">
        
        {/* Top ornamental arch break */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0e2a] px-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="none" stroke="#c9a961" strokeWidth="1.5"/>
          </svg>
        </div>

        {/* Content */}
        <div className="relative w-full h-full flex flex-col items-center justify-center overflow-y-auto overflow-x-hidden pb-8 scrollbar-hide z-10">
          {children}
        </div>
      </div>
    </div>
  );
}

