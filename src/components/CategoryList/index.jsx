import { Link } from 'react-router-dom';
import { imageUrl } from '../../store/shopApi';
import styles from './CategoryList.module.css';

export function CategoryList({ categories, featured = false }) {
  return (
    <ul className={[styles.list, featured ? styles.featured : ''].join(' ')}>
      {categories.map((category) => (
        <li key={category.id}>
          <Link to={`/categories/${category.id}`} className={styles.card}>
            <img src={imageUrl(category.image)} alt="" loading="lazy" />
            <span>{category.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
