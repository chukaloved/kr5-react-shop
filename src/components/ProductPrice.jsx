// Цена товара с учётом скидки

import { Stack, Typography } from '@mui/material';
import { formatPrice, getFinalPrice } from '../utils/productUtils';

function ProductPrice({ product, size = 'h6' }) {
  const finalPrice = getFinalPrice(product);
  const hasDiscount = finalPrice < product.price;

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'baseline', flexWrap: 'wrap' }} useFlexGap>
      <Typography variant={size} component="p" sx={{ fontWeight: 700 }}>
        {formatPrice(finalPrice)}
      </Typography>
      {hasDiscount && (
        <Typography component="p" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
          <span className="visually-hidden">Старая цена: </span>
          {formatPrice(product.price)}
        </Typography>
      )}
    </Stack>
  );
}

export default ProductPrice;
