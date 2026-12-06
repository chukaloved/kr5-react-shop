// Страница оформления заказа

import { useEffect, useState } from 'react';
import FormField from '../components/FormField';
import { validateOrderForm } from '../utils/formValidation';

const ORDER_DRAFT_STORAGE_KEY = 'kr5-react-shop-order-draft';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  comment: ''
};

function loadDraft() {
  const savedDraft = localStorage.getItem(ORDER_DRAFT_STORAGE_KEY);

  if (!savedDraft) {
    return initialFormData;
  }

  try {
    return { ...initialFormData, ...JSON.parse(savedDraft) };
  } catch {
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    return initialFormData;
  }
}

function OrderPage() {
  const [formData, setFormData] = useState(loadDraft);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formMessage, setFormMessage] = useState('');

  const errors = validateOrderForm(formData);
  const isFormValid = Object.keys(errors).length === 0;

  useEffect(() => {
    localStorage.setItem(ORDER_DRAFT_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  function handleFieldChange(event) {
    const { name, value } = event.target;

    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
    setFormMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage('Проверьте поля формы.');
      return;
    }

    console.table(formData);
    setFormMessage('Заявка подготовлена. Данные выведены в консоль.');
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  function handleClearDraft() {
    setFormData(initialFormData);
    setFormMessage('');
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  }

  return (
    <section className="order-page" aria-labelledby="order-title">
      <div className="order-page__header">
        <h1 id="order-title">Заявка на заказ</h1>
        <p>Заполните форму. Данные сохраняются как черновик в браузере.</p>
      </div>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <FormField
          label="Имя"
          name="name"
          value={formData.name}
          error={isSubmitted ? errors.name : ''}
          onChange={handleFieldChange}
          placeholder="Введите имя"
        />

        <FormField
          label="E-mail"
          name="email"
          type="email"
          value={formData.email}
          error={isSubmitted ? errors.email : ''}
          onChange={handleFieldChange}
          placeholder="example@mail.ru"
        />

        <FormField
          label="Телефон"
          name="phone"
          type="tel"
          value={formData.phone}
          error={isSubmitted ? errors.phone : ''}
          onChange={handleFieldChange}
          placeholder="+7 (900) 000-00-00"
        />

        <FormField
          label="Комментарий"
          name="comment"
          value={formData.comment}
          error={isSubmitted ? errors.comment : ''}
          onChange={handleFieldChange}
          placeholder="Какой товар интересует, удобное время для звонка"
          as="textarea"
        />

        <div className="order-form__actions">
          <button className="button" type="submit">
            Отправить заявку
          </button>
          <button className="button button--secondary" type="button" onClick={handleClearDraft}>
            Очистить черновик
          </button>
        </div>

        {formMessage && (
          <p className="form-message" aria-live="polite">
            {formMessage}
          </p>
        )}
      </form>
    </section>
  );
}

export default OrderPage;
