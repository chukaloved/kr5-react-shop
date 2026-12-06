// Поле формы с подписью и текстом ошибки

import { MenuItem, TextField } from '@mui/material';

function FormField({
  label,
  name,
  type = 'text',
  value,
  error,
  onChange,
  onBlur,
  placeholder = '',
  as = 'input',
  required = false,
  options = null,
  ...inputProps
}) {
  return (
    <TextField
      id={`order-${name}`}
      label={label}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      placeholder={placeholder}
      required={required}
      error={Boolean(error)}
      helperText={error || ' '}
      fullWidth
      multiline={as === 'textarea'}
      rows={as === 'textarea' ? 4 : undefined}
      select={Boolean(options)}
      slotProps={{ htmlInput: inputProps }}
    >
      {options &&
        options.map((option) => (
          <MenuItem key={option.value} value={option.value} disabled={option.disabled}>
            {option.label}
          </MenuItem>
        ))}
    </TextField>
  );
}

export default FormField;
