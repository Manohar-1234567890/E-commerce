import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';

export default function CartPage() {
  const { cart, totals, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="page-shell">
      <Header />
      <main className="cart-page">
        <section className="cart-panel">
          <h1>Your Cart</h1>
          {cart.length === 0 ? (
            <div className="status-panel">
              <p>Your cart is empty.</p>
              <Link to="/" className="primary-button">
                Continue shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="cart-grid">
                {cart.map((item) => {
                  const image = item.images?.[0] || item.image || '/placeholder.svg';
                  return (
                    <article key={item.id} className="cart-item">
                      <img
                        src={image}
                        alt={item.title}
                        onError={(event) => {
                          const img = event.currentTarget;
                          if (img.src !== '/placeholder.svg') {
                            img.src = '/placeholder.svg';
                          }
                        }}
                      />
                      <div>
                        <h2>{item.title}</h2>
                        <p>{item.category?.name || item.category || 'Category'}</p>
                        <div className="quantity-row">
                          <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            −
                          </button>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(event) => updateQuantity(item.id, Number(event.target.value))}
                          />
                          <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            +
                          </button>
                        </div>
                      </div>
                      <div className="cart-actions">
                        <span className="price">${(item.price * item.quantity).toFixed(2)}</span>
                        <button type="button" className="text-button" onClick={() => removeFromCart(item.id)}>
                          Remove
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
              <aside className="order-summary">
                <h2>Order Summary</h2>
                <p>{totals.itemCount} items</p>
                <strong>${totals.subtotal.toFixed(2)}</strong>
                <Link to="/checkout" className="primary-button full-width">
                  Proceed to Checkout
                </Link>
              </aside>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
