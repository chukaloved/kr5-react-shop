// Страница товара

import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import {
  Alert,
  Box,
  Button,
  Chip,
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
import { getProductById, getProducts } from '../api/productsApi';
import ProductList from '../components/ProductList';
import ProductPrice from '../components/ProductPrice';
import { ErrorState, LoadingState } from '../components/StatusViews';
import { categoryNames } from '../data/categories';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useShop } from '../hooks/useShop';

function ProductPage() {
  const { productId } = useParams();
  const { addToCart, isFavorite, toggleFavorite } = useShop();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useDocumentTitle(product ? product.title : 'Товар');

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

        if (loadedProduct) {
          const allProducts = await getProducts({ signal: controller.signal });
          setSimilarProducts(
            allProducts.filter(
              (item) => item.category === loadedProduct.category && item.id !== loadedProduct.id
            )
          );
        }
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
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
    return <LoadingState text="Загрузка товара..." />;
  }

  if (error) {
    return <ErrorState title="Не удалось загрузить товар" error={error} onRetry={handleRetry} />;
  }

  if (!product) {
    return (
      <Stack spacing={2} sx={{ maxWidth: 560 }}>
        <Typography variant="h4" component="h1">
          Товар не найден
        </Typography>
        <Alert severity="warning">
          Товара с номером «{productId}» нет. Проверьте адрес страницы или вернитесь в каталог.
        </Alert>
        <Button component={Link} to="/catalog" variant="contained" sx={{ alignSelf: 'start' }}>
          Вернуться в каталог
        </Button>
      </Stack>
    );
  }

  const favorite = isFavorite(product.id);

  return (
    <Stack spacing={6}>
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

            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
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
              {product.discountPercent > 0 && (
                <Chip label={`Скидка ${product.discountPercent}%`} color="error" />
              )}
            </Stack>

            <Typography color="text.secondary">{product.description}</Typography>

            <ProductPrice product={product} size="h4" />

            <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                disabled={!product.isAvailable}
                onClick={() => addToCart(product)}
              >
                {product.isAvailable ? 'Добавить в корзину' : 'Нет в наличии'}
              </Button>
              {product.isAvailable && (
                <Button component={Link} to={`/order?product=${product.id}`} variant="outlined" size="large">
                  Купить в 1 клик
                </Button>
              )}
              <Button
                size="large"
                aria-pressed={favorite}
                onClick={() => toggleFavorite(product)}
                startIcon={favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
              >
                {favorite ? 'В избранном' : 'В избранное'}
              </Button>
            </Stack>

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
          </Stack>
        </Box>
      </Box>

      {similarProducts.length > 0 && (
        <Box component="section" aria-labelledby="similar-title">
          <Typography id="similar-title" variant="h5" component="h2" gutterBottom>
            Похожие товары
          </Typography>
          <ProductList products={similarProducts} onAddToCart={addToCart} />
        </Box>
      )}
    </Stack>
  );
}

export default ProductPage;
