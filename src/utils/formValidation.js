// Проверка полей формы заказа

export const MAX_ORDER_QUANTITY = 10;

export function formatPhone(value) {
  let digits = value.replace(/\D/g, '');

  if (digits === '') {
    return '';
  }

  if (digits[0] === '8') {
    digits = `7${digits.slice(1)}`;
  } else if (digits[0] !== '7') {
    digits = `7${digits}`;
  }

  digits = digits.slice(0, 11);

  let result = '+7';
  if (digits.length > 1) result += ` (${digits.slice(1, 4)}`;
  if (digits.length >= 4) result += ')';
  if (digits.length > 4) result += ` ${digits.slice(4, 7)}`;
  if (digits.length > 7) result += `-${digits.slice(7, 9)}`;
  if (digits.length > 9) result += `-${digits.slice(9, 11)}`;

  return result;
}

export function validateOrderForm(formData, options = {}) {
  const errors = {};

  const name = formData.name.trim();
  const email = formData.email.trim();
  const phoneDigits = formData.phone.replace(/\D/g, '');
  const address = formData.address.trim();
  const comment = formData.comment.trim();
  const quantity = Number(formData.quantity);

  if (name.length < 2) {
    errors.name = 'Введите имя не короче 2 символов.';
  } else if (!/^[A-Za-zА-Яа-яЁё\s-]+$/.test(name)) {
    errors.name = 'Имя может содержать только буквы, пробел и дефис.';
  }

  if (email === '') {
    errors.email = 'Введите e-mail.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Введите корректный e-mail, например name@mail.ru.';
  }

  if (phoneDigits.length !== 11) {
    errors.phone = 'Введите номер полностью: +7 (900) 000-00-00.';
  }

  if (options.needsProduct) {
    if (formData.productId === '') {
      errors.productId = 'Выберите товар.';
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_ORDER_QUANTITY) {
      errors.quantity = `Количество от 1 до ${MAX_ORDER_QUANTITY}.`;
    }
  }

  if (formData.delivery === 'courier' && address.length < 5) {
    errors.address = 'Укажите адрес доставки.';
  }

  if (comment.length > 0 && comment.length < 10) {
    errors.comment = 'Комментарий должен содержать не менее 10 символов или быть пустым.';
  }

  if (!formData.agreement) {
    errors.agreement = 'Нужно согласие на обработку персональных данных.';
  }

  return errors;
}
