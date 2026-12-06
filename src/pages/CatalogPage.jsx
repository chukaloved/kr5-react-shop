// Страница каталога

import { useEffect, useState } from 'react';
import { getProducts } from '../api/productsApi';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { getPreparedProducts } from '../utils/productUtils';

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count';

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);
    return Number(savedCount) || 0;
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProducts = await getProducts({ signal: controller.signal });
        setProducts(loadedProducts);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товары.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  useEffect(() => {
    localStorage.setItem(ADDED_COUNT_STORAGE_KEY, String(addedCount));
  }, [addedCount]);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  const isFiltered =
    searchQuery !== '' || selectedCategory !== 'all' || sortType !== 'default';

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  function handleAddToCart(product) {
    console.log(`Товар добавлен: ${product.title}`);
    setAddedCount((prevCount) => prevCount + 1);
  }

  function handleReset() {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortType('default');
  }

  if (isLoading) {
    return <p className="status-message">Загрузка товаров...</p>;
  }

  if (error) {
    return (
      <section className="info-page">
        <h1>Не удалось загрузить каталог</h1>
        <p className="status-message status-message--error">{error}</p>
        <button className="button" type="button" onClick={handleRetry}>
          Попробовать снова
        </button>
      </section>
    );
  }

  return (
    <section className="catalog-page" aria-labelledby="catalog-title">
      <div className="catalog-page__header">
        <h1 id="catalog-title">Каталог товаров</h1>
        <p>
          Найдено товаров: <strong>{visibleProducts.length}</strong>
          {' · '}
          Добавлено товаров: <strong>{addedCount}</strong>
        </p>
      </div>

      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />

      {isFiltered && (
        <button className="button button--secondary" type="button" onClick={handleReset}>
          Сбросить фильтры
        </button>
      )}

      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
    </section>
  );
}

export default CatalogPage;
