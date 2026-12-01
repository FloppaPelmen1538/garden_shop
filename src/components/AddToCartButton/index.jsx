import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../../store/cartSlice';
import { ActionButton } from '../ActionButton';
import styles from './AddToCartButton.module.css';

export function AddToCartButton({ product, quantity = 1, className = '' }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);
  const timer = useRef();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function handleAdd() {
    dispatch(addItem({ id: product.id, quantity }));
    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1300);
  }

  const label = added ? 'Added' : 'Add to cart';
  return (
    <ActionButton
      className={styles.button + ' ' + className}
      variant={added ? 'confirmed' : 'primary'}

      aria-label={label + ' — ' + product.title}
      onClick={handleAdd}
    >
      <span aria-live="polite">{label}</span>
    </ActionButton>
  );
}
