// Запрос к серверу и разбор JSON-ответа

export async function requestJson(url, options = {}) {
  const response = await fetch(url, options);

  if (!response.ok) {
    const error = new Error(`Ошибка HTTP: ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
}
