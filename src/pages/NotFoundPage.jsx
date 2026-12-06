// Страница 404

import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <section className="info-page">
      <p className="info-page__code">404</p>
      <h1>Страница не найдена</h1>
      <p>
        Возможно, адрес был введён неправильно или такой страницы больше не
        существует.
      </p>
      <Link className="button" to="/">
        Вернуться на главную
      </Link>
    </section>
  );
}

export default NotFoundPage;
