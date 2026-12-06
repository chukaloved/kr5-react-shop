// Страница каталога

import { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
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
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Загрузка товаров...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 560 }}>
        <Alert severity="error">Не удалось загрузить каталог: {error}</Alert>
        <Button variant="contained" type="button" onClick={handleRetry} sx={{ alignSelf: 'start' }}>
          Попробовать снова
        </Button>
      </Stack>
    );
  }

  return (
    <Stack component="section" spacing={3} aria-labelledby="catalog-title">
      <Box>
        <Typography id="catalog-title" variant="h4" component="h1" gutterBottom>
          Каталог товаров
        </Typography>
        <Typography color="text.secondary">
          Найдено товаров: <strong>{visibleProducts.length}</strong>
          {' · '}
          Добавлено товаров: <strong>{addedCount}</strong>
        </Typography>
      </Box>

      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />

      {isFiltered && (
        <Button variant="outlined" type="button" onClick={handleReset} sx={{ alignSelf: 'start' }}>
          Сбросить фильтры
        </Button>
      )}

      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
    </Stack>
  );
}

export default CatalogPage;
