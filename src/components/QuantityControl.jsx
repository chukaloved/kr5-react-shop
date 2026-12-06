// Изменение количества товара в корзине

import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { IconButton, Stack, TextField } from '@mui/material';
import { MAX_QUANTITY } from '../utils/cartUtils';

function QuantityControl({ productTitle, quantity, onChange }) {
  return (
    <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
      <IconButton
        aria-label={`Уменьшить количество: ${productTitle}`}
        onClick={() => onChange(quantity - 1)}
        disabled={quantity <= 1}
        size="small"
      >
        <RemoveIcon />
      </IconButton>

      <TextField
        value={quantity}
        onChange={(event) => onChange(Number(event.target.value))}
        type="number"
        size="small"
        sx={{ width: 72 }}
        slotProps={{
          htmlInput: {
            min: 1,
            max: MAX_QUANTITY,
            inputMode: 'numeric',
            'aria-label': `Количество: ${productTitle}`
          }
        }}
      />

      <IconButton
        aria-label={`Увеличить количество: ${productTitle}`}
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= MAX_QUANTITY}
        size="small"
      >
        <AddIcon />
      </IconButton>
    </Stack>
  );
}

export default QuantityControl;
