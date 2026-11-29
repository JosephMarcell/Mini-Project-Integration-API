import { Link } from 'react-router-dom'

function Button({
  href,
  to,
  type = 'button',
  onClick,
  disabled = false,
  variant = 'primary',
  className = '',
  children,
}) {
  const base =
    variant === 'outline'
      ? 'inline-block text-brand border border-brand rounded-full font-medium py-2 px-5 text-sm hover:bg-brand hover:text-white transition-colors'
      : 'inline-block text-white rounded-full bg-brand font-medium py-2 px-5 text-sm hover:bg-brand-hover transition-colors'

  const styles = `${base} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  )
}

export default Button
