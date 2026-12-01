import { useEffect, useRef } from 'react';
import styles from './OrderDialog.module.css';

export function OrderDialog({ onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby="order-dialog-title"
      aria-describedby="order-dialog-description"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}
    >
      <div className={styles.content}>
        <button
          type="button"
          className={styles.close}
          onClick={() => dialog.current.close()}
          aria-label="Close order confirmation"
        >
          ×
        </button>
        <h2 id="order-dialog-title">Congratulations!</h2>
        <p id="order-dialog-description">
          Your order has been successfully placed on the website. A manager will
          contact you shortly to confirm your order.
        </p>
      </div>
    </dialog>
  );
}
