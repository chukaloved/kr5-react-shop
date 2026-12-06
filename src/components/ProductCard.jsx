// Карточка товара

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Link as MuiLink,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { categoryNames } from '../data/categories';
import { formatPrice } from '../utils/productUtils';

function ProductCard({ product, onAddToCart }) {
  const productUrl = `/catalog/${product.id}`;

  return (
    <Card component="article" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {product.image && (
        <CardMedia
          component="img"
          image={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.alt || product.title}
          loading="lazy"
          sx={{ height: 200, objectFit: 'contain', bgcolor: '#ffffff', p: 2 }}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h3" gutterBottom>
          <MuiLink component={Link} to={productUrl} color="inherit" underline="hover">
            {product.title}
          </MuiLink>
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>

        <Typography variant="h6" component="p" sx={{ mb: 1 }}>
          {formatPrice(product.price)}
        </Typography>

        <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
          <Chip label={categoryNames[product.category]} size="small" variant="outlined" />
          <Chip
            label={product.isAvailable ? 'В наличии' : 'Нет в наличии'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />
          <Chip label={`★ ${product.rating}`} size="small" variant="outlined" />
        </Stack>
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
            {product.isAvailable ? 'Добавить' : 'Недоступно'}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
