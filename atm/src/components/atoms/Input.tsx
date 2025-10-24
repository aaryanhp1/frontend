import React from 'react';

type InputProps = {
  type?: 'text' | 'password' | 'number';
  placeholder?: string;
  value?: string | number; // ← allow number too
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  text?: string;
};

const Input: React.FC<InputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
    />
  );
};

export default Input;
