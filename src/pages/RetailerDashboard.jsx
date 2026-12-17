export default function RetailerDashboard({ account, onHome, onLogout }) {
  return (
    <main className="retailer-workspace">
      <aside>
        <button className="auth-brand" type="button" onClick={onHome}><span>V</span> VinnuOS</button>
        <p>Retailer workspace</p>
        <nav>
          <button className="active">Overview</button>
          <button>Products</button>
          <button>Inventory</button>
          <button>Orders</button>
          <button>Store profile</button>
        </nav>
        <button className="retailer-logout" type="button" onClick={onLogout}>Sign out</button>
      </aside>
      <section>
        <header>
          <div><p>Verified retailer</p><h1>{account?.name || "Retailer dashboard"}</h1></div>
          <span>Verified</span>
        </header>
        <div className="retailer-stats">
          <article><span>Products</span><strong>24</strong><small>In this demo store</small></article>
          <article><span>Orders</span><strong>18</strong><small>Recent marketplace orders</small></article>
          <article><span>Inventory</span><strong>86%</strong><small>Stock information ready</small></article>
        </div>
        <div className="retailer-panel">
          <p>Store overview</p>
          <h2>Welcome to your retailer workspace</h2>
          <p>This verified retailer account has access to the demo store management area.</p>
        </div>
      </section>
    </main>
  );
}
