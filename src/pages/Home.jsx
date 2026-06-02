import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getCategories, getProducts } from '../utils/api';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortOrder, setSortOrder] = useState(searchParams.get('sort') || 'popular');

  const searchQuery = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || 'all';
  const [heroSearch, setHeroSearch] = useState(searchQuery);

  useEffect(() => {
    setLoading(true);
    Promise.all([getProducts(), getCategories()])
      .then(([productsData, categoriesData]) => {
        setProducts(productsData);
        setCategories(categoriesData || []);
      })
      .catch(() => setError('Unable to load products right now.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    setHeroSearch(searchQuery);
  }, [searchQuery]);

  const handleHeroSearch = (event) => {
    event.preventDefault();
    const nextParams = new URLSearchParams(searchParams);

    if (heroSearch) {
      nextParams.set('q', heroSearch);
      nextParams.delete('category');
    } else {
      nextParams.delete('q');
    }

    setSearchParams(nextParams);
  };

  const categoryNames = useMemo(() => {
    const names = categories.map((item) => (typeof item === 'string' ? item : item.name || String(item.id)));
    return ['all', ...Array.from(new Set(names))];
  }, [categories]);

  const normalizeText = (text) =>
    String(text)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();

  const getEditDistance = (a, b) => {
    const matrix = Array.from({ length: a.length + 1 }, () => []);
    for (let i = 0; i <= a.length; i += 1) matrix[i][0] = i;
    for (let j = 0; j <= b.length; j += 1) matrix[0][j] = j;

    for (let i = 1; i <= a.length; i += 1) {
      for (let j = 1; j <= b.length; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        matrix[i][j] = Math.min(
          matrix[i - 1][j] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j - 1] + cost
        );
      }
    }

    return matrix[a.length][b.length];
  };

  const fuzzyMatch = (value, query) => {
    const normalizedValue = normalizeText(value);
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) return true;
    if (normalizedValue.includes(normalizedQuery) || normalizedQuery.includes(normalizedValue)) {
      return true;
    }
    return getEditDistance(normalizedValue, normalizedQuery) <= 1;
  };

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        if (categoryFilter !== 'all') {
          const category = product.category?.name || product.category || '';
          return category.toLowerCase() === categoryFilter.toLowerCase();
        }
        return true;
      })
      .filter((product) => {
        if (!searchQuery) return true;
        return [product.title, product.description, product.category?.name || product.category]
          .filter(Boolean)
          .some((value) => fuzzyMatch(value, searchQuery));
      });
  }, [products, categoryFilter, searchQuery]);

  const sortedProducts = useMemo(() => {
    const items = [...filteredProducts];
    if (sortOrder === 'low') {
      items.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortOrder === 'high') {
      items.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else {
      items.sort((a, b) => {
        const aRating = a.rating?.rate || a.rating || 0;
        const bRating = b.rating?.rate || b.rating || 0;
        return bRating - aRating;
      });
    }
    return items;
  }, [filteredProducts, sortOrder]);

  const handleCategoryChange = (category) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('q');

    if (category === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', category);
    }
    setSearchParams(nextParams);
  };

  useEffect(() => {
    const nextParams = new URLSearchParams(searchParams);
    if (sortOrder) {
      nextParams.set('sort', sortOrder);
    }
    setSearchParams(nextParams, { replace: true });
  }, [sortOrder]);

  return (
    <div className="page-shell">
      <Header />
      <section className="category-strip">
        <nav className="category-nav" aria-label="Product categories">
          <ul>
            {categoryNames.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  className={categoryFilter === category ? 'active' : ''}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category === 'all' ? 'All' : category}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <main className="content-grid">
        <section className="hero-panel home-hero">
          <div className="hero-copy-group">
            <p className="eyebrow">Discover</p>
            <h1>Home</h1>
            <p className="hero-copy">
              Discover curated products from furniture, electronics, clothes, and toys — all in one place.
            </p>
            <form className="hero-search-form" onSubmit={handleHeroSearch} role="search">
              <input
                type="search"
                value={heroSearch}
                onChange={(event) => setHeroSearch(event.target.value)}
                placeholder="Search a product"
                aria-label="Search products"
              />
              <button type="submit">Search</button>
            </form>
            <div className="hero-stats">
              <div>
                <strong>{sortedProducts.length}</strong>
                <span>Products</span>
              </div>
              <div>
                <strong>{categoryNames.length - 1}</strong>
                <span>Categories</span>
              </div>
            </div>
          </div>
          <div className="hero-preview">
            <div className="hero-preview-card">
              <div className="hero-preview-copy">
                <span>Featured product</span>
                <h2>{sortedProducts[0]?.title || 'Latest favorite'}</h2>
              </div>
              <img
                src={sortedProducts[0]?.images?.[0] || sortedProducts[0]?.image || '/placeholder.svg'}
                alt={sortedProducts[0]?.title || 'Featured product'}
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="filters-panel">
          <div className="filter-row">
            <div className="filter-group">
              <label htmlFor="sort">Sort by</label>
              <select id="sort" value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
                <option value="popular">Best rated</option>
                <option value="low">Price: Low to high</option>
                <option value="high">Price: High to low</option>
              </select>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="status-panel">Loading products...</div>
        ) : error ? (
          <div className="status-panel error">{error}</div>
        ) : (
          <section className="products-grid">
            {sortedProducts.length ? (
              sortedProducts.map((product) => <ProductCard key={product.id} product={product} />)
            ) : (
              <div className="status-panel">No products matched your search or filters.</div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
