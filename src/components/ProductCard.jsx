// Карточка товара

import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  IconButton,
  Link as MuiLink,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { categoryNames } from '../data/categories';
import { useShop } from '../hooks/useShop';
import ProductPrice from './ProductPrice';

function ProductCard({ product, onAddToCart }) {
  const { isFavorite, toggleFavorite } = useShop();
  const productUrl = `/catalog/${product.id}`;
  const favorite = isFavorite(product.id);

  return (
    <Card component="article" sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 12, left: 12, zIndex: 1 }}>
        {product.isPopular && <Chip label="Хит" color="primary" size="small" />}
        {product.discountPercent > 0 && (
          <Chip label={`−${product.discountPercent}%`} color="error" size="small" />
        )}
      </Stack>

      <IconButton
        aria-label={`Избранное: ${product.title}`}
        aria-pressed={favorite}
        onClick={() => toggleFavorite(product)}
        sx={{ position: 'absolute', top: 6, right: 6, zIndex: 1, color: favorite ? 'error.main' : 'grey.700' }}
      >
        {favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
      </IconButton>

      {product.image && (
        <CardMedia
          component="img"
          image={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.alt || product.title}
          loading="lazy"
          sx={{ height: 200, objectFit: 'contain', bgcolor: '#ffffff', p: 2 }}
        />
      )}

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography variant="h6" component="h3" gutterBottom>
          <MuiLink component={Link} to={productUrl} color="inherit" underline="hover">
            {product.title}
          </MuiLink>
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>

        <Box sx={{ mt: 'auto' }}>
          <ProductPrice product={product} />

          <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mt: 1 }}>
            <Chip label={categoryNames[product.category]} size="small" variant="outlined" />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
              color={product.isAvailable ? 'success' : 'default'}
              size="small"
            />
            <Chip label={`★ ${product.rating}`} size="small" variant="outlined" />
          </Stack>
        </Box>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button component={Link} to={productUrl} size="small" variant="outlined">
            Подробнее
          </Button>
          <Button
            size="small"
            variant="contained"
            disabled={!product.isAvailable}
            onClick={() => onAddToCart(product)}
          >
            {product.isAvailable ? 'В корзину' : 'Нет в наличии'}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
