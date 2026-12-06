// Подвал сайта

import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <nav className="site-footer__nav" aria-label="Навигация в подвале">
          <Link to="/catalog">Каталог</Link>
          <Link to="/order">Оформить заказ</Link>
          <Link to="/cart">Корзина</Link>
        </nav>
        <p>© 2026 DeviceHub. Учебный проект.</p>
        <p>Чукалов Егор, ЭФБО-03-25 · Фронтенд и бэкенд разработка</p>
      </div>
    </footer>
  );
}

export default Footer;
