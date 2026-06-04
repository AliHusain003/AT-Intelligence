export default function IconButton({
  children,
  onClick,
  tooltip,
  className = '',
  disabled = false,
  active = false,
  type = 'button',
  ...rest
}) {
  return (
    <button
      type={type}
      className={`icon-btn${active ? ' active' : ''}${className ? ' ' + className : ''}`}
      onClick={onClick}
      disabled={disabled}
      title={tooltip}
      aria-label={tooltip}
      {...rest}
    >
      {children}
    </button>
  );
}
