import styles from './ProductFilter.module.css';

export const initialFilters = {
  min: '',
  max: '',
  discounted: false,
  sort: 'default',
};

export function ProductFilter({
  filters,
  onChange,
  showDiscount = true,
  invalidRange,
}) {
  const update = (key, value) => onChange({ ...filters, [key]: value });
  return (
    <div>
      <div className={styles.filters} aria-label="Product filters" role="group">
        <fieldset className={styles.price}>
          <legend className="visually-hidden">Price range</legend>
          <span aria-hidden="true">Price</span>
          <input
            type="number"
            min="0"
            step="any"
            placeholder="from"
            aria-label="Minimum price"
            value={filters.min}
            onChange={(event) => update('min', event.target.value)}
            aria-invalid={invalidRange}
          />
          <input
            type="number"
            min="0"
            step="any"
            placeholder="to"
            aria-label="Maximum price"
            value={filters.max}
            onChange={(event) => update('max', event.target.value)}
            aria-invalid={invalidRange}
          />
        </fieldset>
        {showDiscount && (
          <label className={styles.discount}>
            Discounted items
            <input
              type="checkbox"
              checked={filters.discounted}
              onChange={(event) => update('discounted', event.target.checked)}
            />
          </label>
        )}
        <label className={styles.sort}>
          Sorted
          <select
            value={filters.sort}
            onChange={(event) => update('sort', event.target.value)}
          >
            <option value="default">by default</option>
            <option value="newest">newest</option>
            <option value="price-desc">price: high-low</option>
            <option value="price-asc">price: low-high</option>
          </select>
        </label>
      </div>
      {invalidRange && (
        <p className={styles.error} role="status">
          Enter a valid range. Prices must start at zero or above, and the
          maximum must be at least the minimum.
        </p>
      )}
    </div>
  );
}
