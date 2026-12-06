// Поле формы с подписью и текстом ошибки

import { TextField } from '@mui/material';

function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  placeholder = '',
  as = 'input',
  required = false
}) {
  return (
    <TextField
      id={`order-${name}`}
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      error={Boolean(error)}
      helperText={error || ' '}
      fullWidth
      multiline={as === 'textarea'}
      rows={as === 'textarea' ? 4 : undefined}
    />
  );
}

export default FormField;
