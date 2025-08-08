import React from 'react';

// Define the props the component will accept, extending standard input attributes
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = ({ label, name, error, ...props }: InputProps) => {
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    marginBottom: '1rem',
  };

  const labelStyle: React.CSSProperties = {
    marginBottom: '0.5rem',
    fontSize: '12px',
    fontWeight: '600',
    color: '#262626',
  };

  const inputStyle: React.CSSProperties = {
    padding: '12px 10px',
    border: '1px solid #dbdbdb',
    borderRadius: '4px',
    backgroundColor: '#fafafa',
    fontSize: '14px',
  };

  const errorStyle: React.CSSProperties = {
    marginTop: '0.25rem',
    fontSize: '12px',
    color: 'red',
  };

  return (
    <div style={containerStyle}>
      {label && <label htmlFor={name} style={labelStyle}>{label}</label>}
      <input
        id={name}
        name={name}
        style={{ ...inputStyle, ...(error ? { borderColor: 'red' } : {}) }}
        {...props}
      />
      {error && <span style={errorStyle}>{error}</span>}
    </div>
  );
};