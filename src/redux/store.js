import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './slices/productsSlice';
import cartReducer from './slices/cartSlice';

// configureStore() wires up the Redux DevTools, middleware (including the
// thunk middleware that powers createAsyncThunk), and combines every slice
// reducer into a single root reducer.
export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
  },
});

export default store;
