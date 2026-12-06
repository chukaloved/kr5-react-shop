// Получение товаров: mock-данные или backend API

import { API_BASE_URL, USE_BACKEND } from './config';
import { requestJson } from './http';

const PRODUCTS_URL = USE_BACKEND
  ? `${API_BASE_URL}/products`
  : `${import.meta.env.BASE_URL}products.json`;

let productsCache = null;

export async function getProducts(options = {}) {
  if (productsCache) {
    return productsCache;
  }

  const products = await requestJson(PRODUCTS_URL, options);

  if (!Array.isArray(products)) {
    throw new Error('Сервер вернул данные в неверном формате.');
  }

  productsCache = products;
  return products;
}

export async function getProductById(productId, options = {}) {
  const numericProductId = Number(productId);

  if (!Number.isInteger(numericProductId) || numericProductId <= 0) {
    return null;
  }

  if (USE_BACKEND) {
    try {
      return await requestJson(`${PRODUCTS_URL}/${numericProductId}`, options);
    } catch (error) {
      if (error.status === 404) {
        return null;
      }
      throw error;
    }
  }

  const products = await getProducts(options);
  return products.find((product) => product.id === numericProductId) || null;
}
