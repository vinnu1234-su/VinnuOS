export default function ProductDetails({ product, onBack }) {
  const store = product.primaryStore || {
    name: product.store || "VinnuOS marketplace",
    address: "Store address available after verification",
    distance: "Nearby",
    opens: "9:00 AM",
    closes: "9:00 PM",
    status: "Open",
  };

  const relatedStores = [
    { name: store.name, address: store.address, distance: store.distance, price: product.price, stock: product.stock, status: store.status, isPrimary: true },
    { name: "City Retail Hub", address: "Central store, Bengaluru", distance: "3.6 km", price: product.category === "electronics" ? "₹24,499" : product.category === "groceries" ? "₹799" : "₹17,999", stock: 11, status: "Open" },
    { name: "Nearby Local Market", address: "Indiranagar, Bengaluru", distance: "4.2 km", price: product.category === "electronics" ? "₹25,299" : product.category === "groceries" ? "₹729" : "₹18,199", stock: 6, status: "Closes soon" },
  ];

  return (
    <main className="detail-page">
      <button className="back-button" type="button" onClick={onBack}>
        ← Back to shopping
      </button>

      <div className="detail-layout">
        <section className="detail-media">
          <img src={product.image} alt={product.name} />
        </section>

        <section className="detail-info">
          <p className="detail-store">{product.store || "VinnuOS marketplace"}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{product.price}</p>
          <p className="detail-description">
            Available from nearby retailers with local delivery or store pickup.
            Product specifications, live availability and store offers will appear
            here when connected to marketplace data.
          </p>

          <div className="detail-actions">
            <button type="button" className="primary-action">Check nearby availability</button>
            <button type="button" className="secondary-action">♡ Save</button>
          </div>

          <div className="detail-meta">
            <div><span>Stock</span><strong>{product.stock ?? "—"} pieces available</strong></div>
            <div><span>Pickup</span><strong>{store.name}</strong></div>
            <div><span>Delivery</span><strong>Same/next day</strong></div>
          </div>

          <section className="selected-store">
            <div className="selected-store-heading">
              <div>
                <p>Available at</p>
                <h2>{store.name}</h2>
              </div>
              <span className={store.status === "Open" ? "open-status" : "closing-status"}>{store.status}</span>
            </div>
            <p className="store-address">{store.address}</p>
            <div className="store-facts">
              <div><span>Distance</span><strong>{store.distance}</strong></div>
              <div><span>Opening</span><strong>{store.opens}</strong></div>
              <div><span>Closing</span><strong>{store.closes}</strong></div>
              <div><span>Stock</span><strong>{product.stock ?? "—"} pcs</strong></div>
            </div>
            {store.directionsUrl && (
              <a className="directions-button" href={store.directionsUrl} target="_blank" rel="noreferrer">
                Get directions →
              </a>
            )}
          </section>
        </section>
      </div>

      <section className="related-store-section">
        <div className="related-store-heading">
          <div><p>Compare nearby availability</p><h2>Stores selling this product</h2></div>
          <span>{relatedStores.length} stores</span>
        </div>
        <div className="related-store-grid">
          {relatedStores.map((related) => (
            <article className="related-store-card" key={`${related.name}-${related.distance}`}>
              <div className="related-store-title">
                <div><h3>{related.name}</h3><p>{related.address}</p></div>
                {related.isPrimary && <span className="primary-store-tag">Selected</span>}
              </div>
              <img src={product.image} alt={product.name} />
              <div className="related-store-facts">
                <div><span>Price</span><strong>{related.price}</strong></div>
                <div><span>Distance</span><strong>{related.distance}</strong></div>
                <div><span>Stock</span><strong>{related.stock} pcs</strong></div>
              </div>
              <div className="related-store-footer">
                <span className={related.status === "Open" ? "open-status" : "closing-status"}>{related.status}</span>
                <button type="button">View store</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
