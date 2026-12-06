// Страница категории товаров

import { Stack, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import CategoryLinks from '../components/CategoryLinks';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { ErrorState } from '../components/StatusViews';
import { categoryNames } from '../data/categories';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { filterProductsByCategory } from '../utils/productUtils';
import NotFoundPage from './NotFoundPage';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function CategoryPage() {
  const { categoryId } = useParams();
  const { products, isLoading, error, retry } = useProducts();
  const { addToCart } = useShop();

  useDocumentTitle(categoryNames[categoryId]);

  if (!categoryNames[categoryId]) {
    return <NotFoundPage />;
  }

  if (isLoading) {
    return <ProductListSkeleton count={3} />;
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
