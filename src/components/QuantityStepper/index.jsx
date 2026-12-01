import styles from './QuantityStepper.module.css';

export function QuantityStepper({ value, onChange, name }) {
  return (
    <div
      className={styles.stepper}
      role="group"
      aria-label={`Quantity for ${name}`}
    >
      <button
        type="button"
        aria-label={`Decrease quantity for ${name}`}
        onClick={() => onChange(value - 1)}
        disabled={value <= 1}
      >
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button
        type="button"
        aria-label={`Increase quantity for ${name}`}
        onClick={() => onChange(value + 1)}
        disabled={value >= Number.MAX_SAFE_INTEGER}
      >
        +
      </button>
    </div>
  );
}
