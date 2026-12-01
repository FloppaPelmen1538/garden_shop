import { ProductCard } from '../ProductCard';
import styles from './ProductList.module.css';

export function ProductList({ products }) {
  return (
    <ul className={styles.list}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
