export default function ReviewStars({ rating = 0, count = 0 }) {
  const stars = Array.from({ length: 5 }, (_, index) => index + 1);

  return (
    <div className="review-stars" aria-label={`Rating ${rating} out of 5`}>
      {stars.map((star) => (
        <span key={star} className={star <= Math.round(rating) ? 'filled' : ''}>
          ★
        </span>
      ))}
      <small>{count ? `(${count})` : ''}</small>
    </div>
  );
}
