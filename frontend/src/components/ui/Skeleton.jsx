import React from 'react';

export const Skeleton = ({
  width = '100%',
  height = '20px',
  circle = false,
  className = '',
  style,
  ...props
}) => {
  return (
    <span
      className={`gt-skeleton ${circle ? 'gt-skeleton--circle' : ''} ${className}`}
      style={{
        width,
        height,
        ...style,
      }}
      {...props}
    />
  );
};

export default Skeleton;
