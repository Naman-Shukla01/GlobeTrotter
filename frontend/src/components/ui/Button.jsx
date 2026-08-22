import React from 'react';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  type = 'button',
  iconLeft,
  iconRight,
  onClick,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`gt-btn gt-btn--${variant} gt-btn--${size} ${fullWidth ? 'gt-btn--full' : ''} ${loading ? 'gt-btn--loading' : ''}`}
      {...props}
    >
      {loading && <span className="gt-btn__spinner" aria-hidden="true" />}
      {!loading && iconLeft && <span className="gt-btn__icon-left">{iconLeft}</span>}
      <span>{children}</span>
      {!loading && iconRight && <span className="gt-btn__icon-right">{iconRight}</span>}
    </button>
  );
};

export default Button;
