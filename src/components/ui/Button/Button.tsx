import React from 'react'

interface ButtonProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  size?: 'small' | 'medium' | 'large';
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  children,
  icon,
  iconPosition = 'left',
  size = 'medium',
  className = '',
  onClick,
  disabled = false
}) => {
  const sizeClasses = {
    small: 'px-2 py-1 text-sm rounded',
    medium: 'px-4 py-2 text-md rounded-2xl',
    large: 'px-8 py-3 text-lg rounded-3xl',
  }
  const variantClasses:object = {
    primary: 'bg-[#ED3237] text-white hover:bg-[#d62d32] border-2 border-transparent',
    outline: 'bg-transparent text-[ED3237] border-2 border-[#ED3237] hover:bg[#ED3237] hover:text-white',
    ghost: 'bg-transparent text-[#ED3237] hover:bg-[#ED3237]/10 border-2 border-transparent'
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={` 
        font-medium transition-all duration-200
        flex items-center gap-2 justify-center
        disabled:opacity-50 disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${variantClasses[variant]}
         ${className} `}
    
    >
      {/* check if there is an icon first, check if logoinfront is true, if it is, then put in front, else, put behind */}
      {icon && iconPosition === 'left' && <span className='flex item-center'>{icon}</span>}
      {children}
      {icon && iconPosition === 'right' && <span className='flex item-center'>{icon}</span>}
    </button>
  )
}

export default Button