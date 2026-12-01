import { Link } from 'react-router-dom';
import styles from './BreadcrumbList.module.css';

export function BreadcrumbList({ items }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <ol>
        {[{ to: '/', label: 'Main Page' }, ...items].map(({ to, label }) => (
          <li key={to || label}>
            {to ? (
              <Link to={to}>{label}</Link>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
