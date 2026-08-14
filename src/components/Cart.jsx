import { useDispatch, useSelector } from 'react-redux';
import {
  clearCart,
  selectCartItems,
  selectCartTotalPrice,
  selectCartTotalQuantity,
} from '../redux/slices/cartSlice';
import CartItem from './CartItem';

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const totalPrice = useSelector(selectCartTotalPrice);

  return (
    <section className="cart-section" id="cart">
      <div className="section-heading">
        <p className="section-eyebrow">Redux Toolkit · cartSlice</p>
        <h2>Your cart</h2>
        <p className="section-description">
          Every action here — add, remove, increase, decrease, clear — is a
          Redux action dispatched through <code>useDispatch()</code>.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="state-panel state-panel-empty">
          <p>Your cart is empty.</p>
          <p className="state-panel-detail">Start shopping to add products.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-list">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </ul>

          <aside className="cart-summary">
            <h3>Order summary</h3>
            <div className="cart-summary-row">
              <span>Total items</span>
              <span>{totalQuantity}</span>
            </div>
            <div className="cart-summary-row cart-summary-total">
              <span>Total price</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="btn btn-ghost" onClick={() => dispatch(clearCart())}>
              Clear cart
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;
