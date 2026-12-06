// Страница оформления заказа

import { Alert, Box, Button, Paper, Stack, Typography } from '@mui/material';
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
  const [formMessage, setFormMessage] = useState(null);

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
    setFormMessage(null);
  }

  function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitted(true);

    if (!isFormValid) {
      setFormMessage({ type: 'error', text: 'Проверьте поля формы.' });
      return;
    }

    console.table(formData);
    setFormMessage({ type: 'success', text: 'Заявка подготовлена. Данные выведены в консоль.' });
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
    setFormData(initialFormData);
    setIsSubmitted(false);
  }

  function handleClearDraft() {
    setFormData(initialFormData);
    setFormMessage(null);
    setIsSubmitted(false);
    localStorage.removeItem(ORDER_DRAFT_STORAGE_KEY);
  }

  return (
    <Box component="section" aria-labelledby="order-title" sx={{ maxWidth: 680 }}>
      <Typography id="order-title" variant="h4" component="h1" gutterBottom>
        Заявка на заказ
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Заполните форму. Данные сохраняются как черновик в браузере.
      </Typography>

      <Paper component="form" onSubmit={handleSubmit} noValidate elevation={0} sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack spacing={1}>
          <FormField
            label="Имя"
            name="name"
            value={formData.name}
            error={isSubmitted ? errors.name : ''}
            onChange={handleFieldChange}
            placeholder="Введите имя"
            required
          />

          <FormField
            label="E-mail"
            name="email"
            type="email"
            value={formData.email}
            error={isSubmitted ? errors.email : ''}
            onChange={handleFieldChange}
            placeholder="example@mail.ru"
            required
          />

          <FormField
            label="Телефон"
            name="phone"
            type="tel"
            value={formData.phone}
            error={isSubmitted ? errors.phone : ''}
            onChange={handleFieldChange}
            placeholder="+7 (900) 000-00-00"
            required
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

          <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
            <Button variant="contained" type="submit">
              Отправить заявку
            </Button>
            <Button variant="outlined" type="button" onClick={handleClearDraft}>
              Очистить черновик
            </Button>
          </Stack>

          {formMessage && (
            <Alert severity={formMessage.type} aria-live="polite" sx={{ mt: 2 }}>
              {formMessage.text}
            </Alert>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}

export default OrderPage;
