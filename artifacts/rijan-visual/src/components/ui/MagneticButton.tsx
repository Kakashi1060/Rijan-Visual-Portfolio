import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost' | 'outline';
  className?: string;
  href?: string;
}

export function MagneticButton({ 
  children, 
  variant = 'primary', 
  className = '', 
  href,
  ...props 
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current?.getBoundingClientRect() || { height: 0, width: 0, left: 0, top: 0 };
    
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    setPosition({ x: middleX * 0.2, y: middleY * 0.2 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = "relative inline-flex items-center justify-center px-8 py-4 font-sans font-medium transition-colors duration-300 rounded-sm overflow-hidden group";
  
  const variants = {
    primary: "bg-accent text-black hover:bg-accent/90",
    ghost: "bg-transparent text-foreground hover:text-accent",
    outline: "bg-transparent border border-white/20 text-foreground hover:border-accent hover:text-accent"
  };

  const Element = href ? 'a' : 'button';

  return (
    <Element
      // @ts-ignore
      ref={ref}
      href={href}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        className="flex items-center gap-2"
      >
        {children}
      </motion.div>
    </Element>
  );
}
