import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ActionButton } from '../../components/ActionButton';
import { CartItem } from '../../components/CartItem';
import { CustomerForm } from '../../components/CustomerForm';
import { OrderDialog } from '../../components/OrderDialog';
import { QueryStatus } from '../../components/QueryStatus';
import { SectionHeading } from '../../components/SectionHeading';
import {
  removeItem,
  removeOrderedItems,
  selectCartItems,
  setQuantity,
} from '../../store/cartSlice';
import { useGetProductsQuery, useSendOrderMutation } from '../../store/shopApi';
import { effectivePrice, formatMoney } from '../../utils/products';
import styles from './CartPage.module.css';

export function CartPage() {
  const cart = useSelector(selectCartItems);
  const keys = Object.keys(cart);
  const dispatch = useDispatch();
  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
  } = useGetProductsQuery(undefined, { skip: keys.length === 0 });
  const [sendOrder] = useSendOrderMutation();
  const [order, setOrder] = useState(null);
  const section = useRef(null);
  const productsById = new Map(
    products.map((product) => [String(product.id), product]),
  );
  const rows =
    order ??
    keys.map((id) => ({
      product: productsById.get(id),
      quantity: cart[id],
      id,
    }));
  const items = rows.filter(({ product }) => Boolean(product));
  const count = items.reduce((sum, { quantity }) => sum + quantity, 0);
  const total =
    items.reduce(
      (cents, { product, quantity }) =>
        cents + Math.round(effectivePrice(product) * 100) * quantity,
      0,
    ) / 100;

  async function placeOrder(fields) {
    const orderItems = items.map(({ product, quantity }) => ({
      id: product.id,
      quantity,
    }));
    await sendOrder({ ...fields, items: orderItems }).unwrap();
    setOrder(items);
    dispatch(removeOrderedItems(orderItems));
  }

  function closeOrder() {
    setOrder(null);
    section.current?.focus();
  }

  return (
    <section className={'container ' + styles.page} tabIndex={-1} ref={section}>
      <SectionHeading
        level="h1"
        title="Shopping cart"
        link={{ to: '/products', label: 'Back to the store' }}
      />
      {!rows.length ? (
        <div className={styles.empty}>
          <p>Looks like you have no items in your basket currently.</p>
          <ActionButton to="/products">Continue Shopping</ActionButton>
        </div>
      ) : !order && isError ? (
        <QueryStatus
          message="We couldn’t load your cart items."
          retry={refetch}
        />
      ) : !order && isLoading ? (
        <QueryStatus loading />
      ) : (
        <div className={styles.columns}>
          <ul className={styles.list}>
            {rows.map(({ product, id, quantity }) => (
              <li key={id}>
                {product ? (
                  <CartItem
                    product={product}
                    quantity={quantity}
                    onQuantityChange={(value) =>
                      dispatch(setQuantity({ id, quantity: value }))
                    }
                    onRemove={() => dispatch(removeItem(id))}
                  />
                ) : (
                  <div className={styles.unavailable}>
                    <span>This item is no longer available.</span>
                    <button
                      type="button"
                      onClick={() => dispatch(removeItem(id))}
                    >
                      Remove
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          {items.length > 0 && (
            <div className={styles.order}>
              <h2>Order details</h2>
              <div className={styles.summary}>
                <p>
                  {count} {count === 1 ? 'item' : 'items'}
                </p>
                <div className={styles.total}>
                  <span>Total</span>
                  <strong>{formatMoney(total)}</strong>
                </div>
              </div>
              <CustomerForm
                onSubmit={placeOrder}
                actionLabel="Order"
                submitted={Boolean(order)}
                completedLabel="The Order is Placed"
              />
            </div>
          )}
        </div>
      )}
      {order && <OrderDialog onClose={closeOrder} />}
    </section>
  );
}
