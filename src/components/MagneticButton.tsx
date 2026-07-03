import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Calculate cursor position offset from element center
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    
    // Pull factor (dampens the speed to make it feel natural)
    const strength = 0.35;
    setPosition({ x: x * strength, y: y * strength });
  };

  const handleMouseLeave = () => {
    // Return to original coordinates
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 180, damping: 18, mass: 0.1 }}
      className={`inline-block cursor-pointer ${className}`}
    >
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className="w-full h-full text-inherit bg-transparent border-none p-0 outline-none cursor-pointer flex items-center justify-center"
      >
        {children}
      </button>
    </motion.div>
  );
};

export default MagneticButton;
