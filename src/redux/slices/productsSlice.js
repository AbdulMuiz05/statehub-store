import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// createAsyncThunk generates an action creator that dispatches
// pending / fulfilled / rejected actions automatically around an
// async request. This is the required async data-fetching piece
// of the Redux Toolkit portion of the assignment.
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://dummyjson.com/products?limit=20');

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      return data.products;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to load products.');
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
  // extraReducers listens for the three lifecycle actions that
  // fetchProducts automatically dispatches.
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to load products.';
      });
  },
});

export default productsSlice.reducer;
