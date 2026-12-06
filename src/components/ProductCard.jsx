// Карточка товара

function ProductCard({ product }) {
  const formattedPrice = `${product.price.toLocaleString('ru-RU')} ₽`;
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
        <p className="product-card__price">{formattedPrice}</p>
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
      </div>
    </article>
  );
}

export default ProductCard;
