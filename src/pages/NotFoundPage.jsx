// Страница 404

import { Button, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function NotFoundPage() {
  useDocumentTitle('Страница не найдена');
  return (
    <Stack spacing={2} sx={{ maxWidth: 640 }}>
      <Typography variant="h1" component="p" color="primary" sx={{ fontWeight: 700 }}>
        404
      </Typography>
      <Typography variant="h4" component="h1">
        Страница не найдена
      </Typography>
      <Typography color="text.secondary">
        Возможно, адрес был введён неправильно или такой страницы больше не существует.
      </Typography>
      <Button component={Link} to="/" variant="contained" sx={{ alignSelf: 'start' }}>
        Вернуться на главную
      </Button>
    </Stack>
  );
}

export default NotFoundPage;
