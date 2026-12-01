import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ActionButton } from '../../components/ActionButton';
import { BreadcrumbList } from '../../components/BreadcrumbList';
import { initialFilters, ProductFilter } from '../../components/ProductFilter';
import { ProductList } from '../../components/ProductList';
import { QueryStatus } from '../../components/QueryStatus';
import { useGetCategoryQuery, useGetProductsQuery } from '../../store/shopApi';
import { filterProducts } from '../../utils/products';
import { NotFoundPage } from '../NotFoundPage';
import styles from './ProductCatalogPage.module.css';

export function ProductCatalogPage({ mode }) {
  const { categoryId } = useParams();
  if (mode === 'category' && !/^[1-9]\d*$/.test(categoryId))
    return <NotFoundPage />;
  return (
    <Catalog
      key={mode + (categoryId || '')}
      mode={mode}
      categoryId={categoryId}
    />
  );
}

function Catalog({ mode, categoryId }) {
  const category = mode === 'category';
  const sales = mode === 'sales';
  const categoryQuery = useGetCategoryQuery(categoryId, { skip: !category });
  const productsQuery = useGetProductsQuery(undefined, { skip: category });
  const query = category ? categoryQuery : productsQuery;
  const [filters, setFilters] = useState(initialFilters);
  const title = category
    ? query.data?.category?.title || 'Category'
    : sales
      ? 'Discounted items'
      : 'All products';
  const breadcrumbs = category
    ? [{ label: 'Categories', to: '/categories' }, { label: title }]
    : [{ label: title }];
  const products = (category ? query.data?.data : query.data) ?? [];
  const { min, max } = filters;
  const invalidRange =
    Number(min) < 0 ||
    Number(max) < 0 ||
    (min !== '' && max !== '' && Number(min) > Number(max));
  const results = invalidRange
    ? []
    : filterProducts(products, {
        ...filters,
        discounted: sales || filters.discounted,
      });

  if (category && query.error?.status === 404) return <NotFoundPage />;

  return (
    <div className="container">
      <BreadcrumbList items={breadcrumbs} />
      <section className={styles.content}>
        <h1 className="page-title">{title}</h1>
        {query.isError ? (
          <QueryStatus
            message="We couldn’t load the products."
            retry={query.refetch}
          />
        ) : query.isLoading ? (
          <QueryStatus loading />
        ) : (
          <>
            <ProductFilter
              filters={filters}
              onChange={setFilters}
              showDiscount={!sales}
              invalidRange={invalidRange}
            />
            {results.length ? (
              <ProductList products={results} />
            ) : (
              !invalidRange && (
                <div className={styles.empty}>
                  <QueryStatus
                    message={
                      products.length
                        ? 'No products match these filters.'
                        : 'This category has no products yet.'
                    }
                  />
                  {filters !== initialFilters && (
                    <ActionButton onClick={() => setFilters(initialFilters)}>
                      Clear filters
                    </ActionButton>
                  )}
                </div>
              )
            )}
          </>
        )}
      </section>
    </div>
  );
}
