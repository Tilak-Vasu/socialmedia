import React from 'react';

interface SpinnerProps {
  size?: number; // size in pixels
  color?: string;
}

export const Spinner = ({ size = 24, color = '#262626' }: SpinnerProps) => {
  const spinnerStyle: React.CSSProperties = {
    border: `3px solid rgba(0, 0, 0, 0.1)`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '50%',
    borderLeftColor: color,
    animation: 'spin 1s ease-in-out infinite',
  };

  // Add the keyframes animation to a style tag in the head
  const keyframes = `
    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <div style={spinnerStyle} />
    </>
  );
};