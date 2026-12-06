// Главная страница

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import ProductList from '../components/ProductList';

const advantages = [
  {
    title: 'Оригинальная техника',
    text: 'Только проверенная периферия от официальных поставщиков.'
  },
  {
    title: 'Гарантия 12 месяцев',
    text: 'Обменяем или отремонтируем устройство при заводском браке.'
  },
  {
    title: 'Доставка по Москве',
    text: 'Курьер привезёт заказ на следующий день или забирайте сами.'
  },
  {
    title: 'Помощь с выбором',
    text: 'Подскажем, какая мышь, клавиатура или гарнитура подойдут под ваши задачи.'
  }
];

function HomePage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    getProducts({ signal: controller.signal })
      .then(setProducts)
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error(err);
        }
      });

    return () => controller.abort();
  }, []);

  const popularProducts = products.filter((product) => product.isPopular);

  return (
    <div className="home-page">
      <section
        className="hero"
        style={{
          backgroundImage: `url(${import.meta.env.BASE_URL}images/hero-1280.webp)`
        }}
      >
        <div className="hero__content">
          <h1 className="hero__title">DeviceHub</h1>
          <p className="hero__text">
            Компьютерная периферия и оборудование для игр, стримов и работы
          </p>
          <div className="hero__actions">
            <Link className="button" to="/catalog">
              Перейти в каталог
            </Link>
            <Link className="button button--light" to="/order">
              Оставить заявку
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="advantages-title">
        <h2 id="advantages-title">Преимущества DeviceHub</h2>
        <ul className="advantages">
          {advantages.map((item) => (
            <li className="advantages__item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="popular-title">
        <h2 id="popular-title">Популярные товары</h2>
        <ProductList
          products={popularProducts}
          onAddToCart={(product) => console.log(`Товар добавлен: ${product.title}`)}
        />
      </section>
    </div>
  );
}

export default HomePage;
