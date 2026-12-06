// Страница каталога

import { useEffect, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';

import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { useProducts } from '../hooks/useProducts';
import { getPreparedProducts } from '../utils/productUtils';

const ADDED_COUNT_STORAGE_KEY = 'kr5-react-shop-added-count';

function CatalogPage() {
  const { products, isLoading, error, retry } = useProducts();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [addedCount, setAddedCount] = useState(() => {
    const savedCount = localStorage.getItem(ADDED_COUNT_STORAGE_KEY);
    return Number(savedCount) || 0;
  });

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
        <Button variant="contained" type="button" onClick={retry} sx={{ alignSelf: 'start' }}>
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
