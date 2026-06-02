import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';

export default function Checkout() {
  const { cart, totals, saveOrder, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [success, setSuccess] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.address || cart.length === 0) {
      return;
    }
    saveOrder({
      customer: form,
      items: cart,
      total: totals.subtotal,
      createdAt: new Date().toISOString(),
      status: 'Processing',
    });
    setSuccess(true);
    setTimeout(() => navigate('/orders'), 800);
  };

  return (
    <div className="page-shell">
      <Header />
      <main className="checkout-page">
        <section className="checkout-panel">
          <h1>Checkout</h1>
          {cart.length === 0 ? (
            <div className="status-panel">
              <p>You have no items in the cart to checkout.</p>
              <button type="button" className="primary-button" onClick={() => navigate('/')}>Browse products</button>
            </div>
          ) : (
            <div className="checkout-grid">
              <form className="checkout-form" onSubmit={handleSubmit}>
                <label>
                  Full Name
                  <input type="text" name="name" value={form.name} onChange={handleChange} required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" value={form.email} onChange={handleChange} required />
                </label>
                <label>
                  Shipping Address
                  <textarea name="address" rows="4" value={form.address} onChange={handleChange} required />
                </label>
                <button type="submit" className="primary-button">
                  Place Order
                </button>
                {success && <p className="success-note">Order placed successfully! Redirecting to orders...</p>}
              </form>

              <aside className="checkout-summary">
                <h2>Order Preview</h2>
                <div className="summary-row">
                  <span>Items</span>
                  <span>{totals.itemCount}</span>
                </div>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>${totals.subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row total">
                  <span>Total</span>
                  <span>${totals.subtotal.toFixed(2)}</span>
                </div>
                <div className="checkout-products">
                  {cart.map((item) => (
                    <div key={item.id} className="checkout-product">
                      <span>{item.quantity}x {item.title}</span>
                      <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                    </div>
                  ))}
                </div>
                <button type="button" className="text-button" onClick={clearCart}>
                  Clear cart
                </button>
              </aside>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
