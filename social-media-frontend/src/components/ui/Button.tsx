import React from 'react';

// Define the props the component will accept
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  isLoading?: boolean;
  children: React.ReactNode;
}

export const Button = ({
  children,
  variant = 'primary',
  isLoading = false,
  ...props // Pass down any other button attributes like onClick, disabled, etc.
}: ButtonProps) => {
  // Base styles
  const baseStyle: React.CSSProperties = {
    padding: '10px 20px',
    border: '1px solid transparent',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'background-color 0.2s, opacity 0.2s',
  };

  // Variant-specific styles
  const primaryStyle: React.CSSProperties = {
    backgroundColor: '#0095f6', // Instagram blue
    color: '#fff',
  };

  const secondaryStyle: React.CSSProperties = {
    backgroundColor: '#efefef',
    color: '#000',
  };

  const finalStyle = {
    ...baseStyle,
    ...(variant === 'primary' ? primaryStyle : secondaryStyle),
    // Handle disabled/loading state
    ...(props.disabled || isLoading ? { opacity: 0.7, cursor: 'not-allowed' } : {}),
  };

  return (
    <button style={finalStyle} {...props}>
      {isLoading ? 'Loading...' : children}
    </button>
  );
};