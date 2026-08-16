import React, { useState, useEffect } from 'react';

export const MouseSpotlight = () => {
  const [pos, setPos] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    const handleMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div
      className="fixed pointer-events-none z-[9998] w-[600px] h-[600px] rounded-full mix-blend-screen transition-opacity duration-300"
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        transform: 'translate(-50%, -50%)',
        background: 'radial-gradient(circle, rgba(255, 59, 48, 0.08) 0%, rgba(245, 158, 11, 0.03) 40%, transparent 70%)',
      }}
      aria-hidden="true"
    />
  );
};
