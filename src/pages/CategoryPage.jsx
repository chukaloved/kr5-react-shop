// Страница категории товаров

import { Stack, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import CategoryLinks from '../components/CategoryLinks';
import ProductList from '../components/ProductList';
import { ErrorState, LoadingState } from '../components/StatusViews';
import { categoryNames } from '../data/categories';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { filterProductsByCategory } from '../utils/productUtils';
import NotFoundPage from './NotFoundPage';

function CategoryPage() {
  const { categoryId } = useParams();
  const { products, isLoading, error, retry } = useProducts();
  const { addToCart } = useShop();

  if (!categoryNames[categoryId]) {
    return <NotFoundPage />;
  }

  if (isLoading) {
    return <LoadingState text="Загрузка товаров..." />;
  }

  if (error) {
    return <ErrorState title="Не удалось загрузить товары" error={error} onRetry={retry} />;
  }

  const categoryProducts = filterProductsByCategory(products, categoryId);

  return (
    <Stack component="section" spacing={3} aria-labelledby="category-title">
      <Typography id="category-title" variant="h4" component="h1">
        {categoryNames[categoryId]}
      </Typography>
      <CategoryLinks activeCategory={categoryId} />
      <Typography color="text.secondary">
        Товаров в категории: <strong>{categoryProducts.length}</strong>
      </Typography>
      <ProductList products={categoryProducts} onAddToCart={addToCart} />
    </Stack>
  );
}

export default CategoryPage;
