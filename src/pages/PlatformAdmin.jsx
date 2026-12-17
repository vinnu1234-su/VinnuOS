import { seedDemoAccounts } from "../data/demoAccounts";

export default function PlatformAdmin({ onHome }) {
  const accounts = seedDemoAccounts();
  const users = accounts.filter((account) => account.role === "user");
  const retailers = accounts.filter((account) => account.role === "retailer");
  const verified = retailers.filter((account) => account.status === "verified");
  const pending = retailers.filter((account) => account.status === "pending");

  function approve(accountId) {
    const updated = seedDemoAccounts().map((account) =>
      account.id === accountId ? { ...account, status: "verified" } : account,
    );
    localStorage.setItem("vinnuos-demo-accounts", JSON.stringify(updated));
    window.location.reload();
  }

  return (
    <main className="admin-page">
      <aside className="admin-sidebar">
        <button className="auth-brand" type="button" onClick={onHome}><span>V</span> VinnuOS</button>
        <p>Platform administration</p>
        <nav><button className="active">Overview</button><button>Accounts</button><button>Retailer verification</button></nav>
      </aside>
      <section className="admin-content">
        <header className="admin-header">
          <div><p>Platform overview</p><h1>Good morning, Admin</h1></div>
          <button type="button" onClick={onHome}>View marketplace</button>
        </header>
        <div className="admin-stats">
          <article><span>Users</span><strong>{users.length}</strong><small>Active demo accounts</small></article>
          <article><span>Verified retailers</span><strong>{verified.length}</strong><small>Available on platform</small></article>
          <article><span>Pending verification</span><strong>{pending.length}</strong><small>Awaiting review</small></article>
        </div>
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><p>Retailer verification</p><h2>Pending applications</h2></div></div>
          {pending.length ? (
            <div className="admin-table">
              {pending.map((retailer) => (
                <div className="admin-table-row" key={retailer.id}>
                  <div><strong>{retailer.name}</strong><small>{retailer.email}</small></div>
                  <span className="pending-status">Pending</span>
                  <button type="button" onClick={() => approve(retailer.id)}>Approve</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="admin-empty">No retailers are waiting for verification.</p>
          )}
        </section>
      </section>
    </main>
  );
}
