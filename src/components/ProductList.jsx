import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../redux/slices/productsSlice';
import ProductCard from './ProductCard';

function ProductList() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleRetry = () => {
    dispatch(fetchProducts());
  };

  return (
    <section className="products-section" id="products">
      <div className="section-heading">
        <p className="section-eyebrow">Redux Toolkit · productsSlice</p>
        <h2>Products</h2>
        <p className="section-description">
          Fetched from the DummyJSON API with <code>createAsyncThunk</code> and
          rendered straight from the Redux store — nothing here is hard-coded.
        </p>
      </div>

      {loading && (
        <div className="state-panel state-panel-loading">
          <span className="spinner" aria-hidden="true" />
          <p>Loading products...</p>
        </div>
      )}

      {!loading && error && (
        <div className="state-panel state-panel-error">
          <p>Failed to load products.</p>
          <p className="state-panel-detail">{error}</p>
          <button className="btn btn-primary" onClick={handleRetry}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="product-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
