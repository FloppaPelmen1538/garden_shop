import { createSlice } from '@reduxjs/toolkit';

const storageKey = 'garden-shop.cart';

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([id, quantity]) =>
          /^[1-9]\d*$/.test(id) &&
          Number.isSafeInteger(quantity) &&
          quantity > 0,
      ),
    );
  } catch {
    return {};
  }
}

export function persistCart(items) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(items));
  } catch {
    // The cart remains usable in this tab when browser storage is unavailable.
  }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: restoreCart,
  reducers: {
    addItem(state, { payload: { id, quantity = 1 } }) {
      state[id] = Math.min(
        Number.MAX_SAFE_INTEGER,
        (state[id] || 0) + quantity,
      );
    },
    setQuantity(state, { payload: { id, quantity } }) {
      if (state[id])
        state[id] = Math.max(1, Math.min(Number.MAX_SAFE_INTEGER, quantity));
    },
    removeItem(state, { payload: id }) {
      delete state[id];
    },
    removeOrderedItems(state, { payload: items }) {
      for (const { id, quantity } of items) {
        const remaining = (state[id] || 0) - quantity;
        if (remaining > 0) state[id] = remaining;
        else delete state[id];
      }
    },
  },
});

export const { addItem, setQuantity, removeItem, removeOrderedItems } =
  cartSlice.actions;
export const selectCartItems = (state) => state.cart;
export const selectCartCount = (state) =>
  Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0);
export default cartSlice.reducer;
