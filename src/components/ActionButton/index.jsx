import { Link } from 'react-router-dom';
import styles from './ActionButton.module.css';

export function ActionButton({
  children,
  to,
  variant = 'primary',
  className = '',
  ...props
}) {
  const classes = [styles.button, styles[variant], className].join(' ');
  return to ? (
    <Link className={classes} to={to} {...props}>
      {children}
    </Link>
  ) : (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
