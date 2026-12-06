// Страница каталога

import { Box, Button, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { ErrorState, LoadingState } from '../components/StatusViews';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { getPreparedProducts } from '../utils/productUtils';

function CatalogPage() {
  const { products, isLoading, error, retry } = useProducts();
  const { addToCart } = useShop();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  const isFiltered =
    searchQuery !== '' || selectedCategory !== 'all' || sortType !== 'default';

  function handleReset() {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortType('default');
  }

  if (isLoading) {
    return <LoadingState text="Загрузка товаров..." />;
  }

  if (error) {
    return <ErrorState title="Не удалось загрузить каталог" error={error} onRetry={retry} />;
  }

  return (
    <Stack component="section" spacing={3} aria-labelledby="catalog-title">
      <Box>
        <Typography id="catalog-title" variant="h4" component="h1" gutterBottom>
          Каталог товаров
        </Typography>
        <Typography color="text.secondary">
          Найдено товаров: <strong>{visibleProducts.length}</strong>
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

      <ProductList products={visibleProducts} onAddToCart={addToCart} />
    </Stack>
  );
}

export default CatalogPage;
