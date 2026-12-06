// Страница избранных товаров

import { Alert, Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import ProductListSkeleton from '../components/ProductListSkeleton';
import { ErrorState } from '../components/StatusViews';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function FavoritesPage() {
  useDocumentTitle('Избранное');
  const { products, isLoading, error, retry } = useProducts();
  const { favoriteIds, addToCart } = useShop();

  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id));

  if (isLoading) {
    return <ProductListSkeleton count={3} />;
  }

  if (error) {
    return <ErrorState title="Не удалось загрузить товары" error={error} onRetry={retry} />;
  }

  return (
    <Stack component="section" spacing={3} aria-labelledby="favorites-title">
      <Typography id="favorites-title" variant="h4" component="h1">
        Избранное
      </Typography>

      {favoriteProducts.length === 0 ? (
        <Stack spacing={2} sx={{ maxWidth: 640 }}>
          <Alert severity="info">
            В избранном пока пусто. Нажмите на сердечко на карточке товара, чтобы сохранить его.
          </Alert>
          <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'start' }}>
            Перейти в каталог
          </Button>
        </Stack>
      ) : (
        <ProductList products={favoriteProducts} onAddToCart={addToCart} />
      )}
    </Stack>
  );
}

export default FavoritesPage;
