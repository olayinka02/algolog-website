"use client";
import React from "react";

interface MarqueeRibbonProps {
  text: string;
}

const MarqueeRibbon: React.FC<MarqueeRibbonProps> = ({ text }) => {
  const repeatedText = Array(10).fill(`${text} · \u00A0`).join("");

  return (
    <div className="relative flex justify-center items-center overflow-hidden my-12">
      {/* Left Ribbon */}
      <div className="bg-gray-100 border border-black px-4 py-4 -rotate-3 shadow-[4px_4px_0px_rgba(0,0,0,0.3)] overflow-hidden">
        <div className="flex w-[200%] animate-marquee">
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase whitespace-nowrap">
            {repeatedText}
          </h1>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase whitespace-nowrap">
            {repeatedText}
          </h1>
        </div>
      </div>

      {/* Fold effect */}
      <div className="w-0 h-0 border-t-[30px] border-t-transparent border-r-[30px] border-r-gray-300 border-b-[30px] border-b-transparent -ml-2" />

      {/* Right Ribbon */}
      <div className="bg-gray-200 border border-black px-4 py-4 rotate-2 shadow-[4px_4px_0px_rgba(0,0,0,0.3)] overflow-hidden">
        <div className="flex w-[200%] animate-marquee">
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase whitespace-nowrap">
            {repeatedText}
          </h1>
          <h1 className="text-3xl md:text-5xl font-extrabold uppercase whitespace-nowrap">
            {repeatedText}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default MarqueeRibbon;
