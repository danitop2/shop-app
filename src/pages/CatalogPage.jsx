import { useState, useEffect, useMemo } from 'react';
import { fetchProducts } from '../api/productsApi';
import { useDebounce } from '../hooks/useDebounce';
import ProductCard from '../components/ProductCard';
import Filters from '../components/Filters';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    inStock: false
  });

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    fetchProducts({ search: debouncedSearch, signal: controller.signal })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        if (err.name === 'AbortError') return;
        setError('Не удалось загрузить товары');
        setLoading(false);
      });

    return () => controller.abort();
  }, [debouncedSearch]);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (filters.category && product.category !== filters.category) return false;
      if (filters.minPrice && product.price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && product.price > Number(filters.maxPrice)) return false;
      if (filters.inStock && !product.inStock) return false;
      return true;
    });
  }, [products, filters]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '20px' }}>
      <aside>
        <h3>Фильтры</h3>
        <Filters filters={filters} setFilters={setFilters} />
      </aside>

      <div>
        <h1>Каталог товаров</h1>
        
        <input
          type="search"
          placeholder="Поиск товаров..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: '10px', width: '100%', marginBottom: '20px', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        {loading && <p>Загрузка...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {!loading && !error && filteredProducts.length === 0 && (
          <p style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>Товары не найдены</p>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px' }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CatalogPage;