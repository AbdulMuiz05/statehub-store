import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';
import { useTheme } from '../context/ThemeContext';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  // Context API is used here purely to trigger the shared notification
  // toast — the product data itself stays entirely in Redux.
  const { showNotification } = useTheme();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    showNotification(`${product.title} added to cart!`);
  };

  return (
    <article className="product-card">
      <div className="product-card-image">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </div>
      <div className="product-card-body">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-title">{product.title}</h3>
        <div className="product-card-meta">
          <span className="product-card-price">${product.price?.toFixed(2)}</span>
          <span className="product-card-rating" title="Rating">
            ★ {product.rating?.toFixed(1)}
          </span>
        </div>
        <button className="btn btn-secondary" onClick={handleAddToCart}>
          Add to cart
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
