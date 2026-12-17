export default function Categories({ categories, onCategoryOpen, onProductOpen }) {
  return (
    <section className="category-section" id="categories">
      <div className="category-intro">
        <p className="section-kicker">Browse everything, nearby</p>
        <h2>Explore categories</h2>
        <p>Shop local favourites across the categories you use every day.</p>
      </div>

      {categories.map((category) => (
        <section className="category-showcase" id={`category-${category.id}`} key={category.id}>
          <div className="category-showcase-heading">
            <div>
              <p>{category.count}</p>
              <h3>{category.name}</h3>
            </div>
            <button type="button" onClick={() => onCategoryOpen(category.id)}>
              View all {category.name} <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="category-marquee" aria-label={`${category.name} products`}>
            <div className="category-marquee-track">
              {[...category.products, ...category.products].map((product, index) => (
                <article
                  className="category-product"
                  key={`${product.id}-${index}`}
                  aria-hidden={index >= category.products.length ? "true" : undefined}
                >
                  <button
                    className="category-product-image"
                    type="button"
                    onClick={() => onProductOpen({ ...product, store: `${category.name} marketplace`, category: category.id })}
                    aria-label={`View ${product.name}`}
                  >
                    <img src={product.image} alt={index < category.products.length ? product.name : ""} loading="lazy" />
                  </button>
                  <p>{product.name}</p>
                  <strong>{product.price}</strong>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
    </section>
  );
}
