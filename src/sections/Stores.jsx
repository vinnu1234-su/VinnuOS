import { ArrowIcon } from "../components/icons";
import { imageFallbacks, setFallbackImage } from "../utils/imageFallback";

export default function Stores({ stores, onCategoryOpen }) {
  return (
    <section className="section" id="stores">
      <div className="section-heading">
        <div>
          <p className="section-kicker">Around Bengaluru</p>
          <h2>Stores near you</h2>
        </div>
        <a className="view-all" href="#">Explore stores <ArrowIcon /></a>
      </div>

      <div className="store-grid">
        {stores.map((store) => (
          <button
            className="store-card"
            key={store.id}
            type="button"
            onClick={() =>
              onCategoryOpen(store.category.toLowerCase() === "groceries" ? "groceries" : store.category.toLowerCase())
            }
          >
            <img
              src={store.image}
              alt={`${store.name} storefront`}
              loading="lazy"
              onError={(event) =>
                setFallbackImage(event, imageFallbacks[store.id])
              }
            />
            <div className="store-copy">
              <div>
                <p>{store.category}</p>
                <h3>{store.name}</h3>
              </div>
              <span>{store.distance}</span>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
