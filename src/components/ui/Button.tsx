import React from 'react';
import './Button.scss';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'accent' | 'link';
};

export const Button: React.FC<Props> = ({ variant = 'primary', children, className, ...rest }) => {
  return (
    <button className={`app-btn ${variant} ${className ?? ''}`} {...rest}>
      {children}
    </button>
  );
};
export default Button;
