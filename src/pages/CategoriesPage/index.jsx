import { BreadcrumbList } from '../../components/BreadcrumbList';
import { CategoryList } from '../../components/CategoryList';
import { QueryStatus } from '../../components/QueryStatus';
import { useGetCategoriesQuery } from '../../store/shopApi';
import styles from './CategoriesPage.module.css';

export function CategoriesPage() {
  const { data = [], isLoading, isError, refetch } = useGetCategoriesQuery();
  return (
    <div className="container">
      <BreadcrumbList items={[{ label: 'Categories' }]} />
      <section className={styles.content}>
        <h1 className="page-title">Categories</h1>
        {isError ? (
          <QueryStatus
            message="We couldn’t load the categories."
            retry={refetch}
          />
        ) : isLoading ? (
          <QueryStatus loading />
        ) : data.length ? (
          <CategoryList categories={data} />
        ) : (
          <QueryStatus message="No categories are available right now." />
        )}
      </section>
    </div>
  );
}
