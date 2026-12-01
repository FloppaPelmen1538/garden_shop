import { Link } from 'react-router-dom';
import styles from './SectionHeading.module.css';

export function SectionHeading({ title, link, level = 'h2' }) {
  const Heading = level;
  return (
    <div className={styles.row}>
      <Heading className="page-title">{title}</Heading>
      {link && (
        <>
          <span className={styles.line} />
          <Link to={link.to} className={styles.link}>
            {link.label}
          </Link>
        </>
      )}
    </div>
  );
}
