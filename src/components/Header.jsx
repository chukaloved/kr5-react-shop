// Шапка сайта и навигация

import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { AppBar, Badge, Box, Button, Toolbar, Typography } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../hooks/useShop';

const navItems = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' },
  { to: '/favorites', label: 'Избранное' }
];

const navButtonSx = {
  '&.active': {
    bgcolor: 'common.white',
    color: 'primary.main'
  }
};

function Header() {
  const { cartCount } = useShop();

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ gap: 1, flexWrap: 'wrap', py: 1 }}>
        <Box sx={{ flexGrow: 1 }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 700 }}
          >
            DeviceHub
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85 }}>
            Компьютерная периферия
          </Typography>
        </Box>

        <Box component="nav" aria-label="Основная навигация" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {navItems.map((item) => (
            <Button
              key={item.to}
              component={NavLink}
              to={item.to}
              end={item.end}
              color="inherit"
              sx={navButtonSx}
            >
              {item.label}
            </Button>
          ))}

          <Button
            component={NavLink}
            to="/cart"
            color="inherit"
            sx={navButtonSx}
            aria-label={`Корзина, товаров: ${cartCount}`}
            startIcon={
              <Badge badgeContent={cartCount} color="secondary">
                <ShoppingCartIcon />
              </Badge>
            }
          >
            Корзина
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
