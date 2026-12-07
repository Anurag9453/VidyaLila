"use client";

import React from "react";

interface LilaMascotProps {
  size?: "sm" | "md" | "lg";
  mood?: "happy" | "cheering" | "thinking";
  speech?: string;
  className?: string;
}

const SIZE_MAP = {
  sm: "w-14 h-14",
  md: "w-24 h-24",
  lg: "w-32 h-32 sm:w-36 sm:h-36",
};

export function LilaMascot({
  size = "md",
  mood = "happy",
  speech,
  className = "",
}: LilaMascotProps) {
  return (
    <div className={`inline-flex flex-col items-center ${className}`}>
      {speech && (
        <div className="relative mb-2.5 rounded-2xl bg-white border-2 border-slate-200 px-3.5 py-2 text-xs sm:text-sm font-extrabold text-slate-800 shadow-[0_4px_0_0_#e2e8f0] animate-float">
          <span>{speech}</span>
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rotate-45 bg-white border-r-2 border-b-2 border-slate-200" />
        </div>
      )}

      <div className={`${SIZE_MAP[size]} relative select-none animate-float`}>
        <svg
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_8px_12px_rgba(16,185,129,0.22)]"
        >
          {/* Tail Feathers Fan (Peacock Morpankh) */}
          <ellipse cx="32" cy="74" rx="22" ry="13" transform="rotate(-28 32 74)" fill="#10B981" stroke="#065F46" strokeWidth="3.5" />
          <circle cx="24" cy="70" r="6" fill="#38BDF8" />
          <circle cx="24" cy="70" r="3" fill="#1E1B4B" />

          <ellipse cx="108" cy="74" rx="22" ry="13" transform="rotate(28 108 74)" fill="#10B981" stroke="#065F46" strokeWidth="3.5" />
          <circle cx="116" cy="70" r="6" fill="#38BDF8" />
          <circle cx="116" cy="70" r="3" fill="#1E1B4B" />

          {/* Peacock Crown Plumes */}
          <path d="M62 28 C58 14, 52 12, 48 14" stroke="#065F46" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="46" cy="14" r="5" fill="#FACC15" stroke="#065F46" strokeWidth="2.5" />
          <path d="M70 25 L70 10" stroke="#065F46" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="70" cy="9" r="5.5" fill="#38BDF8" stroke="#065F46" strokeWidth="2.5" />
          <path d="M78 28 C82 14, 88 12, 92 14" stroke="#065F46" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="94" cy="14" r="5" fill="#FACC15" stroke="#065F46" strokeWidth="2.5" />

          {/* Round Duolingo-style Body */}
          <rect x="30" y="28" width="80" height="90" rx="40" fill="#14B8A6" stroke="#065F46" strokeWidth="4" />

          {/* Soft Belly Patch */}
          <ellipse cx="70" cy="92" rx="26" ry="20" fill="#CCFBF1" />

          {/* Big Friendly Eyes */}
          <circle cx="54" cy="60" r="13" fill="#FFFFFF" stroke="#065F46" strokeWidth="3" />
          <circle cx="86" cy="60" r="13" fill="#FFFFFF" stroke="#065F46" strokeWidth="3" />

          {mood === "cheering" ? (
            <>
              <path d="M47 60 Q54 51 61 60" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M79 60 Q86 51 93 60" stroke="#0F172A" strokeWidth="4" strokeLinecap="round" fill="none" />
            </>
          ) : (
            <>
              <circle cx={mood === "thinking" ? "57" : "56"} cy={mood === "thinking" ? "57" : "60"} r="6.5" fill="#0F172A" />
              <circle cx={mood === "thinking" ? "89" : "88"} cy={mood === "thinking" ? "57" : "60"} r="6.5" fill="#0F172A" />
              <circle cx="58.5" cy="57.5" r="2.3" fill="#FFFFFF" />
              <circle cx="90.5" cy="57.5" r="2.3" fill="#FFFFFF" />
            </>
          )}

          {/* Rosy Cheeks */}
          <ellipse cx="41" cy="72" rx="5.5" ry="3.2" fill="#FB7185" fillOpacity="0.65" />
          <ellipse cx="99" cy="72" rx="5.5" ry="3.2" fill="#FB7185" fillOpacity="0.65" />

          {/* Cute Golden Beak */}
          <path d="M63 69 Q70 65 77 69 L70 80 Z" fill="#FBBF24" stroke="#92400E" strokeWidth="2.8" strokeLinejoin="round" />

          {/* Little Wings */}
          <path
            d={mood === "cheering" ? "M31 74 C16 56, 14 48, 24 46 C32 45, 36 58, 34 72" : "M32 76 C22 80, 22 96, 33 98"}
            fill="#0D9488"
            stroke="#065F46"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d={mood === "cheering" ? "M109 74 C124 56, 126 48, 116 46 C108 45, 104 58, 106 72" : "M108 76 C118 80, 118 96, 107 98"}
            fill="#0D9488"
            stroke="#065F46"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Cute Feet */}
          <ellipse cx="56" cy="120" rx="10" ry="5.5" fill="#FBBF24" stroke="#92400E" strokeWidth="2.8" />
          <ellipse cx="84" cy="120" rx="10" ry="5.5" fill="#FBBF24" stroke="#92400E" strokeWidth="2.8" />

          {/* Tiny Scholar Sparkle */}
          <path d="M114 26 L117 33 L124 36 L117 39 L114 46 L111 39 L104 36 L111 33 Z" fill="#FACC15" />
        </svg>
      </div>
    </div>
  );
}
