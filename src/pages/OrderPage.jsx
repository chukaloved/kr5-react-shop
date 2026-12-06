// Страница оформления заказа

import { Alert, AlertTitle, Box, Button, Paper, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { createOrder } from '../api/ordersApi';
import OrderForm from '../components/OrderForm';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { calculateCartTotals, getCartDetails } from '../utils/cartUtils';
import { formatPrice } from '../utils/productUtils';

function OrderPage() {
  useDocumentTitle('Оформление заказа');
  const [searchParams] = useSearchParams();
  const { products } = useProducts();
  const { cartItems, promoCode, clearCart } = useShop();
  const [createdOrder, setCreatedOrder] = useState(null);

  const cartDetails = getCartDetails(cartItems, products);
  const cartTotals = calculateCartTotals(cartDetails, promoCode);

  async function handleSubmitOrder(order) {
    const savedOrder = await createOrder(order);

    if (cartDetails.length > 0) {
      clearCart();
    }

    setCreatedOrder(savedOrder);
  }

  if (createdOrder) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 680 }} aria-live="polite">
        <Alert severity="success">
          <AlertTitle>Заявка {createdOrder.id} отправлена!</AlertTitle>
          Спасибо, {createdOrder.customer.name}. Мы свяжемся с вами для подтверждения заказа.
        </Alert>

        <Paper elevation={0} sx={{ p: 3 }}>
          <Typography variant="h6" component="h2" gutterBottom>
            Состав заказа
          </Typography>
          <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
            {createdOrder.items.map((item) => (
              <li key={item.productId}>
                {item.title} × {item.quantity} — {formatPrice(item.price * item.quantity)}
              </li>
            ))}
          </Box>
          <Typography sx={{ mt: 1, fontWeight: 700 }}>
            Итого: {formatPrice(createdOrder.total)}
          </Typography>
        </Paper>

        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться в каталог
          </Button>
          <Button onClick={() => setCreatedOrder(null)}>Оформить ещё одну заявку</Button>
        </Stack>
      </Stack>
    );
  }

  return (
    <Box component="section" aria-labelledby="order-title" sx={{ maxWidth: 720 }}>
      <Typography id="order-title" variant="h4" component="h1" gutterBottom>
        Оформление заказа
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Поля со звёздочкой обязательны. Данные сохраняются как черновик в браузере.
      </Typography>

      <OrderForm
        products={products}
        cartDetails={cartDetails}
        cartTotals={cartTotals}
        promoCode={promoCode}
        initialProductId={searchParams.get('product')}
        onSubmitOrder={handleSubmitOrder}
      />
    </Box>
  );
}

export default OrderPage;
