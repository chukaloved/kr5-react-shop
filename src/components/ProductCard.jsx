// Карточка товара

import { formatPrice } from '../utils/productUtils';

function ProductCard({ product, onAddToCart }) {
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`;

  return (
    <article className="product-card">
      {product.image && (
        <img
          className="product-card__image"
          src={imageSrc}
          alt={product.alt || product.title}
          width={product.imageWidth}
          height={product.imageHeight}
          loading="lazy"
        />
      )}

      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__description">{product.description}</p>
        <p className="product-card__price">{formatPrice(product.price)}</p>
        <p className="product-card__rating">Рейтинг: {product.rating}</p>
        <p
          className={
            product.isAvailable
              ? 'product-card__status'
              : 'product-card__status product-card__status--out'
          }
        >
          {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
        </p>

        <button
          className="product-card__button"
          type="button"
          disabled={!product.isAvailable}
          onClick={() => onAddToCart(product)}
        >
          {product.isAvailable ? 'Добавить' : 'Недоступно'}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
