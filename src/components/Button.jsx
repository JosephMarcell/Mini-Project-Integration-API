import { Link } from 'react-router-dom'

function Button({ href, to, variant = 'primary', children }) {
  const styles =
    variant === 'outline'
      ? 'inline-block text-brand border border-brand rounded-full font-medium py-2 px-5 text-sm hover:bg-brand hover:text-white transition-colors'
      : 'inline-block text-white rounded-full bg-brand font-medium py-2 px-5 text-sm hover:bg-brand-hover transition-colors'

  if (to) {
    return (
      <Link to={to} className={styles}>
        {children}
      </Link>
    )
  }

  return (
    <a href={href} className={styles}>
      {children}
    </a>
  )
}

export default Button
