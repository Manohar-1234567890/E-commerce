import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getProductById } from '../utils/api';
import { useCart } from '../context/CartContext';
import Header from '../components/Header';
import ReviewStars from '../components/ReviewStars';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    getProductById(id)
      .then(setProduct)
      .catch(() => setError('Product could not be loaded.'))
      .finally(() => setLoading(false));
  }, [id]);

  const fallbackImage = '/placeholder.svg';
  const image = product?.images?.[0] || product?.image || fallbackImage;
  const rating = product?.rating?.rate || product?.rating || 0;

  const handleAdd = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="page-shell">
      <Header />
      <main className="product-detail-page">
        {loading ? (
          <div className="status-panel">Loading product details...</div>
        ) : error ? (
          <div className="status-panel error">{error}</div>
        ) : (
          <div className="product-detail-card">
            <div className="product-detail-image">
              <img
                src={image}
                alt={product.title}
                onError={(event) => {
                  const img = event.currentTarget;
                  if (img.src !== fallbackImage) {
                    img.src = fallbackImage;
                  }
                }}
              />
              <span className="product-category">{product.category?.name || product.category || 'Featured'}</span>
            </div>
            <div className="product-detail-content">
              <div className="detail-tag">{product.category?.name || product.category || 'Featured'}</div>
              <h1>{product.title}</h1>
              <div className="product-detail-meta">
                <ReviewStars rating={rating} count={product.rating?.count} />
                <span className="price">${product.price?.toFixed(2)}</span>
              </div>
              <p className="product-description">{product.description}</p>
              <div className="product-actions detail-actions">
                <label>
                  Quantity
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(event) => setQuantity(Number(event.target.value))}
                  />
                </label>
                <button type="button" onClick={handleAdd} className="primary-button">
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
