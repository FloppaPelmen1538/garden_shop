import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartCount } from '../../store/cartSlice';
import logo from '../../assets/icons/logo.svg';
import cart from '../../assets/icons/cart.svg';
import styles from './Header.module.css';

const links = [
  { to: '/', label: 'Main Page' },
  { to: '/categories', label: 'Categories' },
  { to: '/products', label: 'All products' },
  { to: '/sales', label: 'All sales' },
];

export function Header() {
  const count = useSelector(selectCartCount);

  return (
    <header className={styles.header}>
      <div className={'container ' + styles.inner}>
        <Link to="/" aria-label="Garden Shop home" className={styles.logo}>
          <img src={logo} width="70" height="70" alt="" />
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}>
              {label}
            </NavLink>
          ))}
        </nav>
        <Link
          to="/cart"
          className={styles.cart}
          aria-label={`Shopping cart, ${count} ${count === 1 ? 'item' : 'items'}`}
        >
          <img src={cart} width="48" height="48" alt="" />
          {count > 0 && (
            <span className={styles.count} aria-hidden="true">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
