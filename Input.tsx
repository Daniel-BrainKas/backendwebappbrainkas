
import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, id, ...props }) => {
  return (
    <div className="w-full">
      <label htmlFor={id} className="block text-sm font-medium text-text-secondary sr-only">{label}</label>
      <input
        id={id}
        className="w-full bg-input border border-border text-text-primary rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow"
        placeholder={label}
        {...props}
      />
    </div>
  );
};

export default Input;
