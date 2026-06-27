import React from 'react';

interface CubeLogoProps {
  size?: number | string;
  showText?: boolean;
  textClassName?: string;
  className?: string;
}

export const CubeLogo: React.FC<CubeLogoProps> = ({
  size = 64,
  showText = false,
  textClassName = 'text-blue-900',
  className = '',
}) => {
  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      {/* 3D Isometric Cube Vector SVG */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
      >
        {/* Left Face - Medium Blue */}
        <polygon
          points="100,30 40,65 40,135 100,100"
          fill="#005ec4"
        />
        
        {/* Right Face - Sky Blue */}
        <polygon
          points="100,30 160,65 160,135 100,100"
          fill="#008ce3"
        />
        
        {/* Bottom Face - Deep Navy Blue */}
        <polygon
          points="100,100 40,135 100,170 160,135"
          fill="#000066"
        />

        {/* Inner dividing lines from the center */}
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="30"
          stroke="#000000"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1="100"
          y1="100"
          x2="40"
          y2="135"
          stroke="#000000"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <line
          x1="100"
          y1="100"
          x2="160"
          y2="135"
          stroke="#000000"
          strokeWidth="10"
          strokeLinecap="round"
        />

        {/* Outer Hexagon Border to seal edges with solid round corners */}
        <polygon
          points="100,30 160,65 160,135 100,170 40,135 40,65"
          stroke="#000000"
          strokeWidth="10"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      
      {showText && (
        <span className={`mt-2 text-2xl font-black tracking-wide uppercase font-sans ${textClassName}`}>
          CUBE
        </span>
      )}
    </div>
  );
};
