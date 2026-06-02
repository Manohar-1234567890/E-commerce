import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCart } from '../context/CartContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Cart', to: '/cart' },
  { label: 'Checkout', to: '/checkout' },
  { label: 'My Orders', to: '/orders' },
];

export default function Header() {
  const navigate = useNavigate();
  const { totals } = useCart();
  const location = useLocation();
  const params = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const headerRef = useRef(null);
  const query = params.get('q') || '';
  const [search, setSearch] = useState(query);

  useEffect(() => {
    setSearch(query);
  }, [query]);

  useEffect(() => {
    const updateHeaderHeight = () => {
      if (headerRef.current) {
        document.documentElement.style.setProperty(
          '--header-height',
          `${headerRef.current.offsetHeight}px`
        );
      }
    };

    const updateScrollState = () => {
      document.documentElement.classList.toggle('scrolled', window.scrollY > 24);
    };

    updateHeaderHeight();
    updateScrollState();
    window.addEventListener('resize', updateHeaderHeight);
    window.addEventListener('scroll', updateScrollState, { passive: true });

    return () => {
      window.removeEventListener('resize', updateHeaderHeight);
      window.removeEventListener('scroll', updateScrollState);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextParams = new URLSearchParams(location.search);
    if (search) {
      nextParams.set('q', search);
      nextParams.delete('category');
    } else {
      nextParams.delete('q');
    }
    navigate({ pathname: '/', search: nextParams.toString() });
  };

  return (
    <header className="site-header" ref={headerRef}>
      <div className="brand-bar">
        <Link to="/" className="brand-logo">
          E-Shop
        </Link>
        <nav className="main-nav">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} className={location.pathname === link.to ? 'active' : ''}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <form className="search-form" onSubmit={handleSubmit} role="search">
        <input
          type="search"
          aria-label="Search a product"
          placeholder="Search a product"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="header-actions">
        <Link to="/cart" className="cart-pill" aria-label="View cart">
          Cart <span>{totals.itemCount}</span>
        </Link>
      </div>
    </header>
  );
}
