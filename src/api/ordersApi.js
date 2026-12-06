// Отправка заказа

import { API_BASE_URL, USE_BACKEND } from './config';
import { requestJson } from './http';

const MOCK_DELAY = 1000;

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function createOrder(order) {
  if (USE_BACKEND) {
    return requestJson(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order)
    });
  }

  await wait(MOCK_DELAY);

  return {
    ...order,
    id: `DH-${String(Date.now()).slice(-6)}`,
    createdAt: new Date().toISOString()
  };
}
