export default function RetailerPending({ account, onHome, onLogout }) {
  return (
    <main className="pending-page">
      <section>
        <button className="auth-brand" type="button" onClick={onHome}><span>V</span> VinnuOS</button>
        <div className="pending-card">
          <div className="pending-clock">✓</div>
          <p>Application status</p>
          <h1>Verification in progress</h1>
          <p>{account?.name || "Your store"} is submitted for review. Pending retailers can monitor the verification status from this page.</p>
          <div className="pending-steps">
            <span className="complete">Store details</span>
            <span className="complete">Documents</span>
            <span className="current">Platform review</span>
          </div>
          <button type="button" onClick={onHome}>Return to marketplace</button>
          <button type="button" onClick={onLogout}>Sign out</button>
        </div>
      </section>
    </main>
  );
}
