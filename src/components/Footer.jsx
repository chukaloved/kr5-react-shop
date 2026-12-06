// Подвал сайта

import { Box, Container, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const footerLinks = [
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Оформить заказ' },
  { to: '/cart', label: 'Корзина' }
];

function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#00010d', color: '#ffffff', py: 3, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Stack component="nav" aria-label="Навигация в подвале" direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', mb: 1 }}>
          {footerLinks.map((item) => (
            <MuiLink key={item.to} component={Link} to={item.to} color="inherit">
              {item.label}
            </MuiLink>
          ))}
        </Stack>
        <Typography variant="body2">© 2026 DeviceHub. Учебный проект.</Typography>
        <Typography variant="body2">
          Чукалов Егор, ЭФБО-03-25 · Фронтенд и бэкенд разработка
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
