// Страница корзины

import { Alert, Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <Stack spacing={2} sx={{ maxWidth: 640 }}>
      <Typography variant="h4" component="h1">
        Корзина
      </Typography>
      <Alert severity="info">
        На данном этапе корзина является заготовкой. Полноценная корзина будет
        добавлена в ветке самостоятельных доработок.
      </Alert>
      <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'start' }}>
        Вернуться в каталог
      </Button>
    </Stack>
  );
}

export default CartPage;
