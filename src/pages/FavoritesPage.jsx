// Страница избранных товаров

import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';

function FavoritesPage() {
  const { products, isLoading, error, retry } = useProducts();
  const { favoriteIds, addToCart } = useShop();

  const favoriteProducts = products.filter((product) => favoriteIds.includes(product.id));

  if (isLoading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 560 }}>
        <Alert severity="error">Не удалось загрузить товары: {error}</Alert>
        <Button variant="contained" onClick={retry} sx={{ alignSelf: 'start' }}>
          Попробовать снова
        </Button>
      </Stack>
    );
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
