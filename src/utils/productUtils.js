// Поиск, фильтрация, сортировка и цена товаров

export function formatPrice(price) {
  return `${price.toLocaleString('ru-RU')} ₽`;
}

export function searchProducts(products, query) {
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery === '') {
    return products;
  }

  return products.filter((product) =>
    product.title.toLowerCase().includes(normalizedQuery)
  );
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') {
    return products;
  }

  return products.filter((product) => product.category === category);
}

export function sortProducts(products, sortType) {
  const productsCopy = [...products];

  if (sortType === 'price-asc') {
    return productsCopy.sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
  }

  if (sortType === 'price-desc') {
    return productsCopy.sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
  }

  if (sortType === 'title-asc') {
    return productsCopy.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  }

  if (sortType === 'rating-desc') {
    return productsCopy.sort((a, b) => b.rating - a.rating);
  }

  return productsCopy;
}

export function getPreparedProducts(products, query, category, sortType) {
  let result = [...products];

  result = searchProducts(result, query);
  result = filterProductsByCategory(result, category);
  result = sortProducts(result, sortType);

  return result;
}

export function getFinalPrice(product) {
  if (!product.discountPercent) {
    return product.price;
  }

  return Math.round((product.price * (100 - product.discountPercent)) / 100);
}
