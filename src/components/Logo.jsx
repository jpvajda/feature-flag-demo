import React from 'react';

const Logo = () => {
  return (
    <svg
      width="180"
      height="40"
      viewBox="0 0 180 40"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block' }}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" style={{ stopColor: '#ffffff', stopOpacity: 1 }} />
          <stop offset="50%" style={{ stopColor: '#c0c0c0', stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: '#808080', stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <text
        x="10"
        y="28"
        fontFamily="Arial, sans-serif"
        fontSize="24"
        fontWeight="bold"
        fill="url(#logoGradient)"
        stroke="#000000"
        strokeWidth="0.5"
      >
        Flags4Sale
      </text>
    </svg>
  );
};

export default Logo;
