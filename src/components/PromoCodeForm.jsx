// Ввод и отмена промокода

import { Alert, Box, Button, Stack, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useShop } from '../hooks/useShop';

function PromoCodeForm() {
  const { promoCode, applyPromoCode, removePromoCode } = useShop();
  const [code, setCode] = useState('');
  const [message, setMessage] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    const result = applyPromoCode(code);

    setMessage({ type: result.success ? 'success' : 'error', text: result.message });

    if (result.success) {
      setCode('');
    }
  }

  if (promoCode) {
    return (
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap' }} useFlexGap>
        <Typography>
          Промокод <strong>{promoCode}</strong> применён
        </Typography>
        <Button
          size="small"
          onClick={() => {
            removePromoCode();
            setMessage(null);
          }}
        >
          Отменить
        </Button>
      </Stack>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack direction="row" spacing={1} useFlexGap>
        <TextField
          id="promo-code"
          label="Промокод"
          value={code}
          onChange={(event) => {
            setCode(event.target.value);
            setMessage(null);
          }}
          size="small"
          fullWidth
        />
        <Button type="submit" variant="outlined">
          Применить
        </Button>
      </Stack>
      {message && (
        <Alert severity={message.type} sx={{ mt: 1 }}>
          {message.text}
        </Alert>
      )}
    </Box>
  );
}

export default PromoCodeForm;
