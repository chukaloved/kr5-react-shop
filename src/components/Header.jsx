// Шапка сайта и навигация

import CloseIcon from '@mui/icons-material/Close';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import MenuIcon from '@mui/icons-material/Menu';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../hooks/useShop';
import { useThemeMode } from '../hooks/useThemeMode';

const navItems = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' },
  { to: '/favorites', label: 'Избранное' }
];

const navButtonSx = {
  '&.active': {
    bgcolor: 'background.default',
    color: 'text.primary'
  }
};

function Header() {
  const { cartCount, favoriteIds } = useShop();
  const { mode, toggleMode } = useThemeMode();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const themeLabel = mode === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему';

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ gap: 1, py: 1 }}>
        <IconButton
          color="inherit"
          aria-label="Открыть меню"
          aria-controls="mobile-menu"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
          sx={{ display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <Box sx={{ flexGrow: 1 }}>
          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{ color: 'inherit', textDecoration: 'none', fontWeight: 700 }}
          >
            DeviceHub
          </Typography>
          <Typography variant="body2" sx={{ opacity: 0.85, display: { xs: 'none', sm: 'block' } }}>
            Компьютерная периферия
          </Typography>
        </Box>

        <Box
          component="nav"
          aria-label="Основная навигация"
          sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}
        >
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
              {item.to === '/favorites' && favoriteIds.length > 0 && ` (${favoriteIds.length})`}
            </Button>
          ))}
        </Box>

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
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Корзина
          </Box>
        </Button>

        <Tooltip title={themeLabel}>
          <IconButton color="inherit" onClick={toggleMode} aria-label={themeLabel}>
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Tooltip>
      </Toolbar>

      <Drawer
        id="mobile-menu"
        anchor="left"
        open={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        sx={{ display: { md: 'none' } }}
      >
        <Box sx={{ width: 260 }} role="presentation">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
            <Typography variant="h6" component="p" sx={{ fontWeight: 700 }}>
              DeviceHub
            </Typography>
            <IconButton aria-label="Закрыть меню" onClick={() => setIsMenuOpen(false)}>
              <CloseIcon />
            </IconButton>
          </Box>

          <List component="nav" aria-label="Мобильная навигация">
            {[...navItems, { to: '/cart', label: `Корзина (${cartCount})` }].map((item) => (
              <ListItem key={item.to} disablePadding>
                <ListItemButton
                  component={NavLink}
                  to={item.to}
                  end={item.end}
                  onClick={() => setIsMenuOpen(false)}
                  sx={{ '&.active': { bgcolor: 'action.selected', fontWeight: 700 } }}
                >
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}

export default Header;
