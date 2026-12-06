// Расчёт корзины и промокоды

import { getFinalPrice } from './productUtils';

export const MAX_QUANTITY = 10;

export const promoCodes = {
  DEVICE10: { type: 'percent', value: 10, minTotal: 0, label: 'скидка 10%' },
  STUDENT500: {
    type: 'fixed',
    value: 500,
    minTotal: 5000,
    label: 'скидка 500 ₽ на заказ от 5 000 ₽'
  }
};

export function normalizePromoCode(code) {
  return String(code).trim().toUpperCase();
}

export function normalizeCartItems(items) {
  if (!Array.isArray(items)) {
    return [];
  }

  return items.filter(
    (item) =>
      item &&
      Number.isInteger(item.id) &&
      Number.isInteger(item.quantity) &&
      item.quantity >= 1 &&
      item.quantity <= MAX_QUANTITY
  );
}

export function getCartDetails(cartItems, products) {
  return cartItems
    .map((item) => {
      const product = products.find((productItem) => productItem.id === item.id);

      if (!product) {
        return null;
      }

      const price = getFinalPrice(product);

      return {
        product,
        quantity: item.quantity,
        price,
        sum: price * item.quantity
      };
    })
    .filter(Boolean);
}

export function calculatePromoDiscount(subtotal, promoCode) {
  const promo = promoCodes[promoCode];

  if (!promo || subtotal < promo.minTotal) {
    return 0;
  }

  if (promo.type === 'percent') {
    return Math.round((subtotal * promo.value) / 100);
  }

  return Math.min(promo.value, subtotal);
}

export function calculateCartTotals(cartDetails, promoCode) {
  const count = cartDetails.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cartDetails.reduce((total, item) => total + item.sum, 0);
  const discount = calculatePromoDiscount(subtotal, promoCode);
  const promo = promoCodes[promoCode];

  return {
    count,
    subtotal,
    discount,
    total: subtotal - discount,
    promoWarning:
      promo && subtotal < promo.minTotal
        ? `Промокод ${promoCode} действует на заказ от ${promo.minTotal.toLocaleString('ru-RU')} ₽.`
        : ''
  };
}
