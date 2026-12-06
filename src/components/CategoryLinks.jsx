// Ссылки на страницы категорий

import { Chip, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import { categoryNames } from '../data/categories';

function CategoryLinks({ activeCategory = null }) {
  return (
    <Stack component="nav" aria-label="Категории" direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
      <Chip component={Link} to="/catalog" label="Все товары" clickable variant="outlined" />
      {Object.entries(categoryNames).map(([category, name]) => (
        <Chip
          key={category}
          component={Link}
          to={`/category/${category}`}
          label={name}
          clickable
          color={category === activeCategory ? 'primary' : 'default'}
          variant={category === activeCategory ? 'filled' : 'outlined'}
          aria-current={category === activeCategory ? 'page' : undefined}
        />
      ))}
    </Stack>
  );
}

export default CategoryLinks;
