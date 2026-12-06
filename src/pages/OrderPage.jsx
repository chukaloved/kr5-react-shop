// Страница оформления заказа

import {
  Alert,
  AlertTitle,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Link as MuiLink,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { createOrder } from '../api/ordersApi';
import FormField from '../components/FormField';
import { useProducts } from '../hooks/useProducts';
import { useShop } from '../hooks/useShop';
import { calculateCartTotals, getCartDetails } from '../utils/cartUtils';
import { formatPhone, MAX_ORDER_QUANTITY, validateOrderForm } from '../utils/formValidation';
import { formatPrice, getFinalPrice } from '../utils/productUtils';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  productId: '',
  quantity: '1',
  delivery: 'pickup',
  address: '',
  comment: '',
  agreement: false
};

function loadDraft() {
  try {
    const savedDraft = JSON.parse(localStorage.getItem(ORDER_DRAFT_STORAGE_KEY));
    return savedDraft ? { ...initialFormData, ...savedDraft } : initialFormData;
  } catch {
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    return initialFormData;
  }
}

function OrderPage() {
  useDocumentTitle('Оформление заказа');
  const [searchParams] = useSearchParams();
  const { products } = useProducts();
  const { cartItems, promoCode, clearCart } = useShop();

  const [formData, setFormData] = useState(() => {
    const draft = loadDraft();
    const productFromUrl = searchParams.get('product');
    return productFromUrl ? { ...draft, productId: productFromUrl } : draft;
  });
  const [touched, setTouched] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formMessage, setFormMessage] = useState(null);
  const [createdOrder, setCreatedOrder] = useState(null);

  const cartDetails = getCartDetails(cartItems, products);
  const cartTotals = calculateCartTotals(cartDetails, promoCode);
  const hasCartItems = cartDetails.length > 0;

  const availableProducts = products.filter((product) => product.isAvailable);
  const selectedProduct = availableProducts.find(
    (product) => String(product.id) === formData.productId
  );

  const errors = validateOrderForm(formData, { needsProduct: !hasCartItems });

  if (!hasCartItems && !errors.productId && !selectedProduct) {
    errors.productId = 'Выберите товар из списка.';
  }

  const errorCount = Object.keys(errors).length;

  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  function getFieldError(name) {
    return isSubmitted || touched[name] ? errors[name] : '';
  }

  function handleFieldChange(event) {
    const { name, value, type, checked } = event.target;
    let nextValue = type === 'checkbox' ? checked : value;

    if (name === 'phone') {
      nextValue = formatPhone(value);
    }

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: nextValue
    }));
    setFormMessage(null);
  }

  function handleFieldBlur(event) {
    const { name } = event.target;
    setTouched((prevTouched) => ({ ...prevTouched, [name]: true }));
  }

  function getOrderItems() {
    if (hasCartItems) {
      return cartDetails.map((item) => ({
        productId: item.product.id,
        title: item.product.title,
        quantity: item.quantity,
        price: item.price
      }));
    }

    return [
      {
        productId: selectedProduct.id,
        title: selectedProduct.title,
        quantity: Number(formData.quantity),
        price: getFinalPrice(selectedProduct)
      }
    ];
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (errorCount > 0) {
      setFormMessage({ type: 'error', text: `Проверьте поля формы: ошибок — ${errorCount}.` });
      const firstErrorName = Object.keys(errors)[0];
      const firstErrorField = event.currentTarget.elements.namedItem(firstErrorName);

      if (firstErrorField && typeof firstErrorField.focus === 'function') {
        firstErrorField.focus();
      }
      return;
    }

    const items = getOrderItems();
    const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

    const order = {
      customer: {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone
      },
      delivery: formData.delivery,
      address: formData.delivery === 'courier' ? formData.address.trim() : '',
      comment: formData.comment.trim(),
      items,
      promoCode: hasCartItems ? promoCode : null,
      total: hasCartItems ? cartTotals.total : subtotal
    };

    try {
      setIsSending(true);
      setFormMessage(null);

      const savedOrder = await createOrder(order);

      setCreatedOrder(savedOrder);
      localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
      setFormData(initialFormData);
      setTouched({});
      setIsSubmitted(false);

      if (hasCartItems) {
        clearCart();
      }
    } catch (err) {
      setFormMessage({
        type: 'error',
        text: `Не удалось отправить заявку: ${err.message}. Попробуйте ещё раз.`
      });
    } finally {
      setIsSending(false);
    }
  }

  function handleClearDraft() {
    setFormData(initialFormData);
    setFormMessage(null);
    setTouched({});
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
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

        <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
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

      <Paper
        component="form"
        onSubmit={handleSubmit}
        noValidate
        elevation={0}
        sx={{ p: { xs: 2, sm: 3 } }}
        aria-busy={isSending}
      >
        <Stack spacing={1}>
          <Typography variant="h6" component="h2">
            Контактные данные
          </Typography>

          <FormField
            label="Имя"
            name="name"
            value={formData.name}
            error={getFieldError('name')}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
            placeholder="Введите имя"
            autoComplete="given-name"
            required
          />

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, columnGap: 2 }}>
            <FormField
              label="E-mail"
              name="email"
              type="email"
              value={formData.email}
              error={getFieldError('email')}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              placeholder="example@mail.ru"
              autoComplete="email"
              required
            />

            <FormField
              label="Телефон"
              name="phone"
              type="tel"
              value={formData.phone}
              error={getFieldError('phone')}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              placeholder="+7 (900) 000-00-00"
              autoComplete="tel"
              inputMode="tel"
              required
            />
          </Box>

          <Divider sx={{ my: 1 }} />

          <Typography variant="h6" component="h2">
            Заказ
          </Typography>

          {hasCartItems ? (
            <Box sx={{ pb: 2 }}>
              <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                {cartDetails.map((item) => (
                  <li key={item.product.id}>
                    {item.product.title} × {item.quantity} — {formatPrice(item.sum)}
                  </li>
                ))}
              </Box>
              {cartTotals.discount > 0 && (
                <Typography sx={{ mt: 1, color: 'success.main' }}>
                  Скидка по промокоду {promoCode}: −{formatPrice(cartTotals.discount)}
                </Typography>
              )}
              <Typography sx={{ mt: 1, fontWeight: 700 }}>
                Итого: {formatPrice(cartTotals.total)}
              </Typography>
              <MuiLink component={Link} to="/cart">
                Изменить корзину
              </MuiLink>
            </Box>
          ) : (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '2fr 1fr' }, columnGap: 2 }}>
              <FormField
                label="Товар"
                name="productId"
                value={selectedProduct ? formData.productId : ''}
                error={getFieldError('productId')}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
                options={availableProducts.map((product) => ({
                  value: String(product.id),
                  label: `${product.title} — ${formatPrice(getFinalPrice(product))}`
                }))}
                required
              />

              <FormField
                label="Количество"
                name="quantity"
                type="number"
                value={formData.quantity}
                error={getFieldError('quantity')}
                onChange={handleFieldChange}
                onBlur={handleFieldBlur}
                min={1}
                max={MAX_ORDER_QUANTITY}
                inputMode="numeric"
                required
              />
            </Box>
          )}

          <FormControl sx={{ pb: 2 }}>
            <FormLabel id="delivery-label">Способ получения</FormLabel>
            <RadioGroup
              row
              aria-labelledby="delivery-label"
              name="delivery"
              value={formData.delivery}
              onChange={handleFieldChange}
            >
              <FormControlLabel value="pickup" control={<Radio />} label="Самовывоз" />
              <FormControlLabel value="courier" control={<Radio />} label="Курьерская доставка" />
            </RadioGroup>
          </FormControl>

          {formData.delivery === 'courier' && (
            <FormField
              label="Адрес доставки"
              name="address"
              value={formData.address}
              error={getFieldError('address')}
              onChange={handleFieldChange}
              onBlur={handleFieldBlur}
              placeholder="Город, улица, дом, квартира"
              autoComplete="street-address"
              required
            />
          )}

          <FormField
            label="Комментарий"
            name="comment"
            value={formData.comment}
            error={getFieldError('comment')}
            onChange={handleFieldChange}
            onBlur={handleFieldBlur}
            placeholder="Удобное время для звонка, пожелания к заказу"
            as="textarea"
          />

          <FormControl error={Boolean(getFieldError('agreement'))} sx={{ pb: 1 }}>
            <FormControlLabel
              control={
                <Checkbox
                  name="agreement"
                  checked={formData.agreement}
                  onChange={handleFieldChange}
                  onBlur={handleFieldBlur}
                />
              }
              label="Я согласен на обработку персональных данных *"
            />
            <FormHelperText>{getFieldError('agreement') || ' '}</FormHelperText>
          </FormControl>

          <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
            <Button
              variant="contained"
              type="submit"
              size="large"
              disabled={isSending}
              startIcon={isSending ? <CircularProgress size={18} color="inherit" /> : null}
            >
              {isSending ? 'Отправка…' : 'Отправить заявку'}
            </Button>
            <Button variant="outlined" type="button" onClick={handleClearDraft} disabled={isSending}>
              Очистить черновик
            </Button>
          </Stack>

          {formMessage && (
            <Alert severity={formMessage.type} aria-live="polite" sx={{ mt: 2 }}>
              {formMessage.text}
            </Alert>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}

export default OrderPage;
