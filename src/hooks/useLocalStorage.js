// Состояние с сохранением в localStorage

import { useEffect, useRef, useState } from 'react';

function readValue(key, fallbackValue) {
  try {
    const savedValue = localStorage.getItem(key);
    return savedValue === null ? fallbackValue : JSON.parse(savedValue);
  } catch {
    return fallbackValue;
  }
}

export function useLocalStorage(key, initialValue) {
  const initialValueRef = useRef(initialValue);
  const [value, setValue] = useState(() => readValue(key, initialValue));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn('Не удалось сохранить данные в localStorage', error);
    }
  }, [key, value]);

  useEffect(() => {
    function handleStorage(event) {
      if (event.key === key) {
        setValue(readValue(key, initialValueRef.current));
      }
    }

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key]);

  return [value, setValue];
}
