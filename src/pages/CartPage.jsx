// Страница корзины

import { Link } from 'react-router-dom';

function CartPage() {
  return (
    <section className="info-page">
      <h1>Корзина</h1>
      <p>
        На данном этапе корзина является заготовкой. Полноценная корзина будет
        добавлена в ветке самостоятельных доработок.
      </p>
      <Link className="button" to="/catalog">
        Вернуться в каталог
      </Link>
    </section>
  );
}

export default CartPage;
