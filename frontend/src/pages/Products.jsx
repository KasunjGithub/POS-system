import React, { useEffect, useState } from 'react';
import Filters from '../components/Filters.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { API } from '../api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters, page, sort]);

  async function fetchProducts() {
    setLoading(true);
    const params = new URLSearchParams({ ...filters, page, limit: 24, sort });
    const res = await fetch(`${API}/api/products?${params.toString()}`);
    const json = await res.json();
    setProducts(json.data || []);
    setLoading(false);
  }

  return (
    <div className="container mx-auto p-4">
      <SearchBar onSearch={(q) => setFilters((prev) => ({ ...prev, search: q }))} />
      <div className="flex gap-6">
        <aside className="w-72">
          <Filters onChange={(f) => { setFilters(f); setPage(1); }} />
        </aside>
        <main className="flex-1">
          <div className="flex justify-between items-center mb-4">
            <div className="text-sm text-gray-600">Showing {products.length} results</div>
            <div>
              <select
                className="border p-2 rounded"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="">Sort</option>
                <option value="price_asc">Price: low to high</option>
                <option value="price_desc">Price: high to low</option>
                <option value="newest">Newest</option>
                <option value="best_selling">Best selling</option>
              </select>
            </div>
          </div>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {products.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
