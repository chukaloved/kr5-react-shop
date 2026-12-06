// Доступ к общему состоянию магазина

import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error('useShop нужно использовать внутри ShopProvider.');
  }

  return context;
}
