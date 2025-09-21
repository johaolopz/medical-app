import React from 'react';
import './Card.scss';

export const Card: React.FC<{ className?: string; children?: React.ReactNode }> = ({ children, className }) => {
  return <div className={`card ${className ?? ''}`}>{children}</div>;
};
export default Card;
