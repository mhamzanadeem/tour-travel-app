import './Button.css';

/**
 * Button — reusable CTA button
 * Props:
 *   variant:  'primary' | 'secondary' | 'ghost' | 'outline'
 *   size:     'md' | 'lg'
 *   rounded:  boolean
 *   icon:     string  — material symbol name (shown on right)
 *   onClick:  function
 *   children: node
 *   type:     string  (for forms)
 *   className: string
 */
function Button({
  variant = 'primary',
  size = 'md',
  rounded = true,
  icon,
  onClick,
  children,
  type = 'button',
  className = '',
  disabled = false,
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--size-${size} ${rounded ? 'btn--round' : 'btn--rounded'} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
      {icon && (
        <span className="material-symbols-outlined btn__icon">{icon}</span>
      )}
    </button>
  );
}

export default Button;
