import { Link, useParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';

export default function OrderDetails() {
  const { orderId } = useParams();
  const { orders } = useCart();
  const order = orders.find((item) => String(item.id) === String(orderId));

  return (
    <div className="page-shell">
      <Header />
      <main className="order-detail-page">
        {order ? (
          <section className="order-detail-card">
            <header>
              <h1>Order #{order.id}</h1>
              <p>{new Date(order.createdAt).toLocaleString()}</p>
              <span className="status-badge">{order.status}</span>
            </header>
            <div className="order-detail-grid">
              <div>
                <h2>Customer</h2>
                <p>{order.customer.name}</p>
                <p>{order.customer.email}</p>
                <p>{order.customer.address}</p>
              </div>
              <div>
                <h2>Items</h2>
                {order.items.map((item) => (
                  <div key={item.id} className="order-line-item">
                    <span>{item.quantity} × {item.title}</span>
                    <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                  </div>
                ))}
                <div className="order-line-item total">
                  <strong>Total</strong>
                  <strong>${order.total.toFixed(2)}</strong>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="status-panel error">
            <h2>Order not found</h2>
            <p>The order you are looking for is unavailable.</p>
            <Link to="/orders" className="primary-button">
              Back to orders
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
