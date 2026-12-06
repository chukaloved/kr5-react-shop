// Страница каталога

import { Box, Button, Pagination, Stack, Typography } from '@mui/material';
import { useRef, useState } from 'react';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { ErrorState } from '../components/StatusViews';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { getPreparedProducts } from '../utils/productUtils';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PAGE_SIZE = 6;

function CatalogPage() {
  useDocumentTitle('Каталог');
  const { products, isLoading, error, retry } = useProducts();
  const { addToCart } = useShop();
  const listTopRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortType, setSortType] = useState('default');
  const [page, setPage] = useState(1);

  const visibleProducts = getPreparedProducts(
    products,
    searchQuery,
    selectedCategory,
    sortType
  );

  const pageCount = Math.ceil(visibleProducts.length / PAGE_SIZE);
  const currentPage = Math.min(page, Math.max(pageCount, 1));
  const pageProducts = visibleProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const isFiltered =
    searchQuery !== '' || selectedCategory !== 'all' || sortType !== 'default';

  function updateFilter(setter) {
    return (value) => {
      setter(value);
      setPage(1);
    };
  }

  function handleReset() {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortType('default');
    setPage(1);
  }

  function handlePageChange(event, value) {
    setPage(value);
    listTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (error) {
    return <ErrorState title="Не удалось загрузить каталог" error={error} onRetry={retry} />;
  }

  return (
    <Stack component="section" spacing={3} aria-labelledby="catalog-title">
      <Box ref={listTopRef} sx={{ scrollMarginTop: 96 }}>
        <Typography id="catalog-title" variant="h4" component="h1" gutterBottom>
          Каталог товаров
        </Typography>
        {!isLoading && (
          <Typography color="text.secondary" aria-live="polite">
            Найдено товаров: <strong>{visibleProducts.length}</strong>
          </Typography>
        )}
      </Box>

      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={updateFilter(setSearchQuery)}
        onCategoryChange={updateFilter(setSelectedCategory)}
        onSortChange={updateFilter(setSortType)}
      />

      {isFiltered && (
        <Button variant="outlined" type="button" onClick={handleReset} sx={{ alignSelf: 'start' }}>
          Сбросить фильтры
        </Button>
      )}

      {isLoading ? (
        <ProductListSkeleton />
      ) : (
        <ProductList products={pageProducts} onAddToCart={addToCart} />
      )}

      {pageCount > 1 && (
        <Pagination
          count={pageCount}
          page={currentPage}
          onChange={handlePageChange}
          color="primary"
          sx={{ alignSelf: 'center' }}
          getItemAriaLabel={(type, itemPage, selected) => {
            if (type === 'page') {
              return selected ? `Страница ${itemPage}, текущая` : `Перейти на страницу ${itemPage}`;
            }
            return type === 'next' ? 'Следующая страница' : 'Предыдущая страница';
          }}
        />
      )}
    </Stack>
  );
}

export default CatalogPage;
