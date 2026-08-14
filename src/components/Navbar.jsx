import { useSelector } from 'react-redux';
import { selectCartTotalQuantity } from '../redux/slices/cartSlice';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

function Navbar() {
  // Redux: reading cart quantity from the store.
  const totalQuantity = useSelector(selectCartTotalQuantity);
  // Context API: theme is only read here for the tag-styling below.
  const { theme } = useTheme();

  const scrollToCart = () => {
    document.getElementById('cart')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a className="brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-node" />
            <span className="brand-mark-node" />
            <span className="brand-mark-node" />
          </span>
          <span className="brand-name">
            StateHub<span className="brand-name-accent">Store</span>
          </span>
        </a>

        <nav className="navbar-links">
          <a href="#products" className="navbar-link">
            Products
          </a>
          <span className="state-tag state-tag-context" data-theme={theme}>
            Context
          </span>
          <span className="state-tag state-tag-redux">Redux</span>
        </nav>

        <div className="navbar-actions">
          <ThemeToggle />
          <button className="cart-button" onClick={scrollToCart} aria-label="Open cart">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="9" cy="21" r="1.4" />
              <circle cx="18" cy="21" r="1.4" />
              <path d="M2.5 3h2l2.6 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 7H6" />
            </svg>
            <span className="cart-count">{totalQuantity}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
