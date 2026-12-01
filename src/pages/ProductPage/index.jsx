import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { AddToCartButton } from '../../components/AddToCartButton';
import { BreadcrumbList } from '../../components/BreadcrumbList';
import { DiscountBadge } from '../../components/DiscountBadge';
import { ProductPrice } from '../../components/ProductPrice';
import { QuantityStepper } from '../../components/QuantityStepper';
import { QueryStatus } from '../../components/QueryStatus';
import {
  imageUrl,
  useGetCategoriesQuery,
  useGetProductQuery,
} from '../../store/shopApi';
import { NotFoundPage } from '../NotFoundPage';
import styles from './ProductPage.module.css';

export function ProductPage() {
  const { productId } = useParams();
  const validId = /^[1-9]\d*$/.test(productId);
  const {
    currentData: product,
    isError,
    isFetching,
    error,
    refetch,
  } = useGetProductQuery(productId, { skip: !validId });
  const { data: categories } = useGetCategoriesQuery(undefined, {
    skip: !validId,
  });
  const category = categories?.find((item) => item.id === product?.categoryId);
  if (!validId || error?.status === 404) return <NotFoundPage />;

  const breadcrumbs = category
    ? [
        { label: 'Categories', to: '/categories' },
        { label: category.title, to: `/categories/${category.id}` },
      ]
    : [{ label: 'All products', to: '/products' }];

  return (
    <div className="container">
      <BreadcrumbList
        items={[...breadcrumbs, { label: product?.title || 'Product' }]}
      />
      {isError ? (
        <QueryStatus message="We couldn’t load this product." retry={refetch} />
      ) : isFetching && !product ? (
        <QueryStatus loading />
      ) : (
        product && <ProductDetails key={product.id} product={product} />
      )}
    </div>
  );
}

function ProductDetails({ product }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <article className={styles.product}>
      <img
        className={styles.photo}
        src={imageUrl(product.image)}
        alt={product.title}
      />
      <div className={styles.details}>
        <h1>{product.title}</h1>
        <div className={styles.pricing}>
          <ProductPrice product={product} large />
          <DiscountBadge product={product} />
        </div>
        <div className={styles.actions}>
          <QuantityStepper
            value={quantity}
            onChange={setQuantity}
            name={product.title}
          />
          <AddToCartButton product={product} quantity={quantity} />
        </div>
        {product.description && (
          <section className={styles.description}>
            <h2>Description</h2>
            <p>{product.description}</p>
          </section>
        )}
      </div>
    </article>
  );
}
