// Поиск, фильтр по категории и сортировка каталога

import { Box, FormControl, InputLabel, MenuItem, Select, TextField } from '@mui/material';
import { categoryNames } from '../data/categories';

function CatalogControls({
  searchQuery,
  selectedCategory,
  sortType,
  onSearchChange,
  onCategoryChange,
  onSortChange
}) {
  return (
    <Box
      component="section"
      aria-label="Управление каталогом"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' },
        gap: 2
      }}
    >
      <TextField
        id="catalog-search"
        label="Поиск товара"
        type="search"
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Например, Logitech"
        fullWidth
      />

      <FormControl fullWidth>
        <InputLabel id="category-filter-label">Категория</InputLabel>
        <Select
          labelId="category-filter-label"
          id="category-filter"
          value={selectedCategory}
          label="Категория"
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <MenuItem value="all">Все категории</MenuItem>
          {Object.entries(categoryNames).map(([value, name]) => (
            <MenuItem key={value} value={value}>
              {name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl fullWidth>
        <InputLabel id="sort-select-label">Сортировка</InputLabel>
        <Select
          labelId="sort-select-label"
          id="sort-select"
          value={sortType}
          label="Сортировка"
          onChange={(event) => onSortChange(event.target.value)}
        >
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
          <MenuItem value="rating-desc">По рейтингу</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
}

export default CatalogControls;
