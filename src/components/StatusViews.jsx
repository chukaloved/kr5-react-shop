// Состояния загрузки и ошибки

import { Alert, Box, Button, CircularProgress, Stack, Typography } from '@mui/material';

export function LoadingState({ text = 'Загрузка...' }) {
  return (
    <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }} role="status">
      <CircularProgress />
      <Typography sx={{ mt: 2 }}>{text}</Typography>
    </Box>
  );
}

export function ErrorState({ title, error, onRetry }) {
  return (
    <Stack spacing={2} sx={{ maxWidth: 560 }}>
      <Alert severity="error">
        {title}: {error}
      </Alert>
      <Button variant="contained" type="button" onClick={onRetry} sx={{ alignSelf: 'start' }}>
        Попробовать снова
      </Button>
    </Stack>
  );
}
