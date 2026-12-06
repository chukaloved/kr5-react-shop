// Страница корзины

import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import PromoCodeForm from '../components/PromoCodeForm';
import QuantityControl from '../components/QuantityControl';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { calculateCartTotals, getCartDetails } from '../utils/cartUtils';
import { formatPrice } from '../utils/productUtils';

function CartPage() {
  const { products, isLoading, error, retry } = useProducts();
  const { cartItems, promoCode, changeQuantity, removeFromCart, clearCart } = useShop();

  const cartDetails = getCartDetails(cartItems, products);
  const totals = calculateCartTotals(cartDetails, promoCode);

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
        <Alert severity="error">Не удалось загрузить товары корзины: {error}</Alert>
        <Button variant="contained" onClick={retry} sx={{ alignSelf: 'start' }}>
          Попробовать снова
        </Button>
      </Stack>
    );
  }

  if (cartDetails.length === 0) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 640 }}>
        <Typography variant="h4" component="h1">
          Корзина
        </Typography>
        <Alert severity="info">Корзина пуста. Добавьте товары из каталога.</Alert>
        <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'start' }}>
          Перейти в каталог
        </Button>
      </Stack>
    );
  }

  return (
    <Box component="section" aria-labelledby="cart-title">
      <Typography id="cart-title" variant="h4" component="h1" gutterBottom>
        Корзина
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' },
          gap: 3,
          alignItems: 'start'
        }}
      >
        <Stack component="ul" spacing={2} sx={{ m: 0, p: 0, listStyle: 'none' }}>
          {cartDetails.map(({ product, quantity, price, sum }) => (
            <Paper
              component="li"
              key={product.id}
              elevation={0}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '72px 1fr', sm: '96px 1fr auto' },
                gap: 2,
                alignItems: 'center',
                p: 2
              }}
            >
              <Box
                component="img"
                src={`${import.meta.env.BASE_URL}${product.image}`}
                alt=""
                sx={{ width: '100%', aspectRatio: '1', objectFit: 'contain', bgcolor: '#ffffff', borderRadius: 1, p: 0.5 }}
              />

              <Box>
                <MuiLink component={Link} to={`/catalog/${product.id}`} color="inherit" underline="hover" sx={{ fontWeight: 600 }}>
                  {product.title}
                </MuiLink>
                <Typography variant="body2" color="text.secondary">
                  {formatPrice(price)} за шт.
                </Typography>
                <Box sx={{ mt: 1 }}>
                  <QuantityControl
                    productTitle={product.title}
                    quantity={quantity}
                    onChange={(value) => changeQuantity(product.id, value)}
                  />
                </Box>
              </Box>

              <Stack
                direction={{ xs: 'row', sm: 'column' }}
                spacing={1}
                sx={{
                  gridColumn: { xs: '1 / -1', sm: 'auto' },
                  alignItems: { xs: 'center', sm: 'flex-end' },
                  justifyContent: 'space-between'
                }}
              >
                <Typography sx={{ fontWeight: 700 }}>{formatPrice(sum)}</Typography>
                <IconButton
                  aria-label={`Удалить из корзины: ${product.title}`}
                  onClick={() => removeFromCart(product.id)}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              </Stack>
            </Paper>
          ))}
        </Stack>

        <Paper elevation={0} sx={{ p: 3, position: { md: 'sticky' }, top: { md: 96 } }}>
          <Stack spacing={2}>
            <Typography variant="h6" component="h2">
              Итого
            </Typography>

            <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography>Товаров</Typography>
              <Typography>{totals.count} шт.</Typography>
            </Stack>
            <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography>Сумма</Typography>
              <Typography>{formatPrice(totals.subtotal)}</Typography>
            </Stack>
            {totals.discount > 0 && (
              <Stack direction="row" sx={{ justifyContent: 'space-between', color: 'success.main' }}>
                <Typography>Скидка по промокоду</Typography>
                <Typography>−{formatPrice(totals.discount)}</Typography>
              </Stack>
            )}
            {totals.promoWarning && <Alert severity="warning">{totals.promoWarning}</Alert>}

            <Divider />

            <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography variant="h6" component="p">
                К оплате
              </Typography>
              <Typography variant="h6" component="p">
                {formatPrice(totals.total)}
              </Typography>
            </Stack>

            <PromoCodeForm />

            <Button component={Link} to="/order" variant="contained" size="large">
              Оформить заказ
            </Button>
            <Button onClick={clearCart} color="inherit">
              Очистить корзину
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}

export default CartPage;
