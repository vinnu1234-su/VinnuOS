export default function SearchResults({ query, products, stores, onProductOpen, onStoreOpen }) {
  const normalized = query.trim().toLowerCase();
  const productMatches = products.filter((item) =>
    `${item.name} ${item.store} ${item.category || ""}`.toLowerCase().includes(normalized),
  );
  const storeMatches = stores.filter((item) =>
    `${item.name} ${item.category}`.toLowerCase().includes(normalized),
  );

  return (
    <main className="search-page">
      <div className="search-heading">
        <p>Search results</p>
        <h1>{normalized ? `Results for “${query}”` : "Search VinnuOS"}</h1>
        <span>{productMatches.length + storeMatches.length} matches nearby</span>
      </div>

      <section className="search-section">
        <div className="search-section-heading"><h2>Products</h2><span>{productMatches.length}</span></div>
        {productMatches.length ? (
          <div className="search-product-grid">
            {productMatches.map((product) => (
              <button type="button" className="search-product-card" key={product.id} onClick={() => onProductOpen(product)}>
                <div><img src={product.image} alt={product.name} /></div>
                <p>{product.store}</p>
                <h3>{product.name}</h3>
                <strong>{product.price}</strong>
              </button>
            ))}
          </div>
        ) : <p className="no-results">No matching products found.</p>}
      </section>

      <section className="search-section">
        <div className="search-section-heading"><h2>Stores</h2><span>{storeMatches.length}</span></div>
        {storeMatches.length ? (
          <div className="search-store-grid">
            {storeMatches.map((store) => (
              <button type="button" className="search-store-card" key={store.id} onClick={onStoreOpen}>
                <img src={store.image} alt={store.name} />
                <div><p>{store.category}</p><h3>{store.name}</h3><span>{store.distance}</span></div>
              </button>
            ))}
          </div>
        ) : <p className="no-results">No matching stores found.</p>}
      </section>
    </main>
  );
}
