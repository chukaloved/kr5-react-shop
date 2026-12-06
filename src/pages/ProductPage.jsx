// Страница товара

import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProductById } from '../api/productsApi';
import { categoryNames } from '../data/categories';
import { formatPrice } from '../utils/productUtils';

function ProductPage() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });
        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return <p className="status-message">Загрузка товара...</p>;
  }

  if (error) {
    return (
      <section className="info-page">
        <h1>Не удалось загрузить товар</h1>
        <p className="status-message status-message--error">{error}</p>
        <button className="button" type="button" onClick={handleRetry}>
          Попробовать снова
        </button>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="info-page">
        <h1>Товар не найден</h1>
        <p>Проверьте адрес страницы или вернитесь в каталог.</p>
        <Link className="button" to="/catalog">
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  return (
    <section className="product-page">
      <Link className="back-link" to="/catalog">
        ← Назад в каталог
      </Link>

      <article className="product-details">
        <img
          className="product-details__image"
          src={`${import.meta.env.BASE_URL}${product.image}`}
          alt={product.alt || product.title}
          width={product.imageWidth}
          height={product.imageHeight}
        />

        <div className="product-details__content">
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p>
            <strong>Категория:</strong> {categoryNames[product.category]}
          </p>
          <p>
            <strong>Рейтинг:</strong> {product.rating}
          </p>
          <p>
            <strong>Статус:</strong> {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </p>
          <p className="product-details__price">{formatPrice(product.price)}</p>

          <table className="specs">
            <caption>Характеристики</caption>
            <tbody>
              {product.specs.map((spec) => (
                <tr key={spec.name}>
                  <th scope="row">{spec.name}</th>
                  <td>{spec.value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <Link className="button" to="/order">
            Оставить заявку
          </Link>
        </div>
      </article>
    </section>
  );
}

export default ProductPage;
