// Корзина, промокод, избранное и уведомления

import { useMemo, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import {
  MAX_QUANTITY,
  normalizeCartItems,
  normalizePromoCode,
  promoCodes
} from '../utils/cartUtils';
import { ShopContext } from './ShopContext';

function ShopProvider({ children }) {
  const [storedCart, setStoredCart] = useLocalStorage('devicehub-cart', []);
  const [storedPromo, setPromoCode] = useLocalStorage('devicehub-promo', null);
  const [storedFavorites, setStoredFavorites] = useLocalStorage('devicehub-favorites', []);
  const [notification, setNotification] = useState({
    open: false,
    message: '',
    severity: 'success',
    key: 0
  });

  const cartItems = useMemo(() => normalizeCartItems(storedCart), [storedCart]);
  const promoCode = promoCodes[storedPromo] ? storedPromo : null;
  const favoriteIds = useMemo(
    () => (Array.isArray(storedFavorites) ? storedFavorites.filter(Number.isInteger) : []),
    [storedFavorites]
  );
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  function notify(message, severity = 'success') {
    setNotification({ open: true, message, severity, key: Date.now() });
  }

  function addToCart(product) {
    const currentItem = cartItems.find((item) => item.id === product.id);

    if (currentItem && currentItem.quantity >= MAX_QUANTITY) {
      notify(`Можно заказать не больше ${MAX_QUANTITY} шт. одного товара.`, 'warning');
      return;
    }

    setStoredCart(
      currentItem
        ? cartItems.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...cartItems, { id: product.id, quantity: 1 }]
    );
    notify(`«${product.title}» добавлен в корзину.`);
  }

  function changeQuantity(productId, quantity) {
    const safeQuantity = Math.min(Math.max(Math.round(quantity) || 1, 1), MAX_QUANTITY);

    setStoredCart(
      cartItems.map((item) =>
        item.id === productId ? { ...item, quantity: safeQuantity } : item
      )
    );
  }

  function removeFromCart(productId) {
    setStoredCart(cartItems.filter((item) => item.id !== productId));
  }

  function clearCart() {
    setStoredCart([]);
    setPromoCode(null);
  }

  function applyPromoCode(code) {
    const normalizedCode = normalizePromoCode(code);

    if (normalizedCode === '') {
      return { success: false, message: 'Введите промокод.' };
    }

    if (!promoCodes[normalizedCode]) {
      return { success: false, message: `Промокод ${normalizedCode} не найден.` };
    }

    setPromoCode(normalizedCode);
    return {
      success: true,
      message: `Промокод ${normalizedCode} применён: ${promoCodes[normalizedCode].label}.`
    };
  }

  function removePromoCode() {
    setPromoCode(null);
  }

  function isFavorite(productId) {
    return favoriteIds.includes(productId);
  }

  function toggleFavorite(product) {
    if (isFavorite(product.id)) {
      setStoredFavorites(favoriteIds.filter((id) => id !== product.id));
      notify(`«${product.title}» удалён из избранного.`, 'info');
    } else {
      setStoredFavorites([...favoriteIds, product.id]);
      notify(`«${product.title}» добавлен в избранное.`);
    }
  }

  const value = {
    cartItems,
    cartCount,
    promoCode,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
    favoriteIds,
    isFavorite,
    toggleFavorite,
    notification,
    notify,
    closeNotification: () =>
      setNotification((prevNotification) => ({ ...prevNotification, open: false }))
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export default ShopProvider;
