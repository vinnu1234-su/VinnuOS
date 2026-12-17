import { ArrowIcon } from "../components/icons";
import { imageFallbacks, setFallbackImage } from "../utils/imageFallback";

export default function Products({ products, onProductOpen, onCategoryOpen }) {
  function moveCard(event) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty("--tilt-x", `${-y * 4}deg`);
    card.style.setProperty("--tilt-y", `${x * 5}deg`);
  }

  function resetCard(event) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <section className="section" id="products">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Popular near you</p>
          <h2>Products people love</h2>
        </div>
        <a className="view-all" href="#">View all <ArrowIcon /></a>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <article
            className="product-card"
            key={product.id}
            onPointerMove={moveCard}
            onPointerLeave={resetCard}
          >
            <button
              className="product-image"
              type="button"
              onClick={() => onProductOpen(product)}
              aria-label={`View ${product.name}`}
            >
              <img
                src={product.image}
                alt={product.name}
                loading="lazy"
                onError={(event) =>
                  setFallbackImage(event, imageFallbacks[product.id])
                }
              />
              <span className="save-button" aria-hidden="true">♡</span>
            </button>
            <button
              className="product-copy"
              type="button"
              onClick={() => onProductOpen(product)}
            >
              <p>{product.store}</p>
              <h3>{product.name}</h3>
              <strong>{product.price}</strong>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
