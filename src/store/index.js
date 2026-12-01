import { configureStore } from '@reduxjs/toolkit';
import cart, { persistCart, selectCartItems } from './cartSlice';
import { shopApi } from './shopApi';

export const store = configureStore({
  reducer: { cart, [shopApi.reducerPath]: shopApi.reducer },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(shopApi.middleware),
});

let previousCart = selectCartItems(store.getState());
store.subscribe(() => {
  const nextCart = selectCartItems(store.getState());
  if (nextCart === previousCart) return;
  previousCart = nextCart;
  persistCart(nextCart);
});
