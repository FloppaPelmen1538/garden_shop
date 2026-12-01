import { ActionButton } from '../ActionButton';
import styles from './QueryStatus.module.css';

export function QueryStatus({ loading, message, retry }) {
  return (
    <div className={styles.status} role={retry ? 'alert' : 'status'}>
      <p>{loading ? 'Loading…' : message}</p>
      {retry && <ActionButton onClick={retry}>Try again</ActionButton>}
    </div>
  );
}
