import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import ReviewStars from './ReviewStars';

const fallbackImage = '/placeholder.svg';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const image = product.images?.[0] || product.image || fallbackImage;
  const rating = product.rating?.rate || product.rating || 0;

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-link">
        <figure>
          <img
            src={image}
            alt={product.title}
            loading="lazy"
            onError={(event) => {
              const img = event.currentTarget;
              if (img.src !== fallbackImage) {
                img.src = fallbackImage;
              }
            }}
          />
          <span className="product-category">{product.category?.name || product.category || 'General'}</span>
          <button
            type="button"
            className="image-action"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              addToCart(product, 1);
            }}
          >
            +
          </button>
        </figure>
      </Link>
      <div className="product-body">
        <div className="product-meta">
          <ReviewStars rating={rating} />
          <span className="card-price">${product.price?.toFixed(2)}</span>
        </div>
        <h3>
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <p>{product.description?.slice(0, 90)}{product.description?.length > 90 ? '...' : ''}</p>
        <div className="product-footer">
          <button
            type="button"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              addToCart(product, 1);
            }}
            className="icon-button"
          >
            +
          </button>
          <button type="button" className="primary-button" onClick={() => addToCart(product, 1)}>
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}
