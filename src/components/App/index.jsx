import { useLayoutEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from '../Header';
import { Footer } from '../Footer';
import { HomePage } from '../../pages/HomePage';
import { CategoriesPage } from '../../pages/CategoriesPage';
import { ProductCatalogPage } from '../../pages/ProductCatalogPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';
import { NotFoundPage } from '../../pages/NotFoundPage';
import styles from './App.module.css';

export function App() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.app}>
      <a className={styles.skip} href="#main-content">
        Skip to content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route
            path="categories/:categoryId"
            element={<ProductCatalogPage mode="category" />}
          />
          <Route path="products" element={<ProductCatalogPage mode="all" />} />
          <Route path="products/:productId" element={<ProductPage />} />
          <Route path="sales" element={<ProductCatalogPage mode="sales" />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
