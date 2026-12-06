// Заглушки карточек на время загрузки

import { Box, Card, CardContent, Skeleton } from '@mui/material';

function ProductListSkeleton({ count = 6 }) {
  return (
    <Box
      role="status"
      aria-label="Загрузка товаров"
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: 3
      }}
    >
      {Array.from({ length: count }, (_, index) => (
        <Card key={index} aria-hidden="true">
          <Skeleton variant="rectangular" height={200} />
          <CardContent>
            <Skeleton width="80%" height={32} />
            <Skeleton />
            <Skeleton width="60%" />
            <Skeleton width="40%" height={36} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default ProductListSkeleton;
