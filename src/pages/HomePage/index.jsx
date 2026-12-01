import { ActionButton } from '../../components/ActionButton';
import { CategoryList } from '../../components/CategoryList';
import { DiscountBanner } from '../../components/DiscountBanner';
import { ProductList } from '../../components/ProductList';
import { QueryStatus } from '../../components/QueryStatus';
import { SectionHeading } from '../../components/SectionHeading';
import {
  useGetCategoriesQuery,
  useGetProductsQuery,
} from '../../store/shopApi';
import { hasDiscount } from '../../utils/products';
import styles from './HomePage.module.css';

export function HomePage() {
  const categories = useGetCategoriesQuery();
  const products = useGetProductsQuery();
  const sales = products.data?.filter(hasDiscount).slice(0, 4) ?? [];

  return (
    <>
      <section className={styles.hero}>
        <div className={'container ' + styles.heroContent}>
          <h1>
            Amazing Discounts
            <br className={styles.heroBreak} /> on Garden Products!
          </h1>
          <ActionButton to="/sales" className={styles.heroButton}>
            Check out
          </ActionButton>
        </div>
      </section>
      <div className={'container ' + styles.sections}>
        <section className={styles.section}>
          <SectionHeading
            title="Categories"
            link={{ to: '/categories', label: 'All categories' }}
          />
          {categories.isError ? (
            <QueryStatus
              message="We couldn’t load the categories."
              retry={categories.refetch}
            />
          ) : categories.isLoading ? (
            <QueryStatus loading />
          ) : (
            <CategoryList
              categories={(categories.data ?? []).slice(0, 4)}
              featured
            />
          )}
        </section>
        <DiscountBanner />
        <section className={styles.section}>
          <SectionHeading
            title="Sale"
            link={{ to: '/sales', label: 'All sales' }}
          />
          {products.isError ? (
            <QueryStatus
              message="We couldn’t load the sale items."
              retry={products.refetch}
            />
          ) : products.isLoading ? (
            <QueryStatus loading />
          ) : sales.length ? (
            <ProductList products={sales} />
          ) : (
            <QueryStatus message="No sale items are available right now." />
          )}
        </section>
      </div>
    </>
  );
}
