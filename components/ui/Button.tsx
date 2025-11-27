import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'dark' | 'light' | 'outline';
  icon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'dark', 
  icon = true, 
  className = '',
  ...props 
}) => {
  const baseStyles = "px-6 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2 group text-sm md:text-base";
  
  const variants = {
    dark: "bg-wood-dark text-white hover:bg-gray-800",
    light: "bg-white text-wood-dark hover:bg-gray-100",
    outline: "border border-wood-dark text-wood-dark hover:bg-wood-dark hover:text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && (
        <span className="bg-white/20 rounded-full p-1 group-hover:bg-white/30 transition-colors">
          <ArrowUpRight size={14} className={variant === 'light' ? "text-wood-dark" : "text-current"} />
        </span>
      )}
    </button>
  );
};