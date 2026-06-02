import { Link } from 'react-router-dom';
import Header from '../components/Header';

export default function NotFound() {
  return (
    <div className="page-shell">
      <Header />
      <main className="status-page">
        <div className="status-panel">
          <h1>404</h1>
          <p>Page not found. Explore the store or visit your cart.</p>
          <Link to="/" className="primary-button">
            Back to home
          </Link>
        </div>
      </main>
    </div>
  );
}
