// Страница товара

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { categoryNames } from '../data/categories';
import { formatPrice } from '../utils/productUtils';

function ProductPage() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });
        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Загрузка товара...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 560 }}>
        <Alert severity="error">Не удалось загрузить товар: {error}</Alert>
        <Button variant="contained" type="button" onClick={handleRetry} sx={{ alignSelf: 'start' }}>
          Попробовать снова
        </Button>
      </Stack>
    );
  }

  if (!product) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 560 }}>
        <Typography variant="h4" component="h1">
          Товар не найден
        </Typography>
        <Alert severity="warning">Проверьте адрес страницы или вернитесь в каталог.</Alert>
        <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'start' }}>
          Вернуться в каталог
        </Button>
      </Stack>
    );
  }

  return (
    <Box component="section">
      <Button component={Link} to="/catalog" startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Назад в каталог
      </Button>

      <Box
        component="article"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 4,
          alignItems: 'start'
        }}
      >
        <Paper elevation={0} sx={{ bgcolor: '#ffffff', border: 1, borderColor: 'divider', p: 2 }}>
          <Box
            component="img"
            src={`${import.meta.env.BASE_URL}${product.image}`}
            alt={product.alt || product.title}
            sx={{ display: 'block', width: '100%', maxHeight: 420, objectFit: 'contain' }}
          />
        </Paper>

        <Stack spacing={2}>
          <Typography variant="h4" component="h1">
            {product.title}
          </Typography>

          <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
            <Chip
              component={Link}
              to={`/category/${product.category}`}
              label={categoryNames[product.category]}
              clickable
              variant="outlined"
            />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            <Chip label={`Рейтинг ${product.rating}`} variant="outlined" />
          </Stack>

          <Typography color="text.secondary">{product.description}</Typography>

          <Typography variant="h4" component="p" sx={{ fontWeight: 700 }}>
            {formatPrice(product.price)}
          </Typography>

          <Box>
            <Typography variant="h6" component="h2" gutterBottom>
              Характеристики
            </Typography>
            <Table size="small" aria-label="Характеристики товара">
              <TableBody>
                {product.specs.map((spec) => (
                  <TableRow key={spec.name}>
                    <TableCell component="th" scope="row" sx={{ fontWeight: 600, width: '40%' }}>
                      {spec.name}
                    </TableCell>
                    <TableCell>{spec.value}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Button component={Link} to={`/order?product=${product.id}`} variant="contained" size="large" sx={{ alignSelf: 'start' }}>
            Оставить заявку
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}

export default ProductPage;
