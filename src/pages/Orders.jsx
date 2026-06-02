import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';

export default function Orders() {
  const { orders } = useCart();

  return (
    <div className="page-shell">
      <Header />
      <main className="orders-page">
        <section className="orders-panel">
          <h1>My Orders</h1>
          {orders.length === 0 ? (
            <div className="status-panel">
              <p>You have no completed orders yet.</p>
              <Link to="/" className="primary-button">
                Shop now
              </Link>
            </div>
          ) : (
            <div className="orders-grid">
              {orders.map((order) => (
                <article key={order.id} className="order-card">
                  <div>
                    <h2>Order #{order.id}</h2>
                    <p>{new Date(order.createdAt).toLocaleString()}</p>
                    <p>{order.customer.name}</p>
                  </div>
                  <div className="order-summary-text">
                    <strong>${order.total.toFixed(2)}</strong>
                    <span>{order.items.length} items</span>
                  </div>
                  <Link to={`/orders/${order.id}`} className="text-button">
                    View details
                  </Link>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
