import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string; // Optional custom class
  style?: React.CSSProperties; // Optional inline styles
}

export const Card = ({ children, className, style }: CardProps) => {
  const cardStyle: React.CSSProperties = {
    background: '#ffffff',
    border: '1px solid #dbdbdb',
    borderRadius: '8px',
    padding: '24px',
    ...style, // Merge with any passed inline styles
  };

  return (
    <div style={cardStyle} className={className}>
      {children}
    </div>
  );
};