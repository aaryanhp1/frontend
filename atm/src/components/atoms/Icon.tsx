import React from 'react';
import { FaSearch, FaArrowRight } from 'react-icons/fa';

type IconProps = {
  onClick?: () => void;
  type?: 'search' | 'arrow'; 
  size?: number;
  color?: string;
};

const Icon: React.FC<IconProps> = ({
  onClick,
  type = 'search',
  size = 24,
  color = '#000000ff',
}) => {
  const IconComponent = type === 'arrow' ? FaArrowRight : FaSearch;

  return (
    <button
      onClick={onClick}
      style={{
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label={type}
    >
      <IconComponent size={size} color={color} />
    </button>
  );
};

export default Icon;
