import { useState } from "react";

export default function Profile({ account, onHome, onLogout }) {
  const [activeSection, setActiveSection] = useState("overview");
  const [editing, setEditing] = useState(false);
  const roleLabels = {
    user: "User",
    retailer: "Retailer",
    platform_admin: "Platform admin",
  };

  function navigate(section) {
    setActiveSection(section);
  }

  function openRetailerPortal() {
    if (account?.status === "pending") {
      window.location.hash = "retailer/pending";
    } else {
      window.location.hash = "retailer/dashboard";
    }
  }

  function openSection(section) {
    setActiveSection(section);
  }

  return (
    <main className="profile-page">
      <aside className="profile-sidebar">
        <button className="auth-brand" type="button" onClick={onHome}><span>V</span> VinnuOS</button>
        <nav>
          <button className={activeSection === "overview" ? "active" : ""} onClick={() => navigate("overview")}>Overview</button>
          <button className={activeSection === "information" ? "active" : ""} onClick={() => navigate("information")}>Personal information</button>
          <button className={activeSection === "saved" ? "active" : ""} onClick={() => navigate("saved")}>Saved items</button>
          <button className={activeSection === "security" ? "active" : ""} onClick={() => navigate("security")}>Security</button>
          {account?.role === "retailer" && <button className={activeSection === "store" ? "active" : ""} onClick={() => navigate("store")}>Store management</button>}
          {account?.role === "platform_admin" && <button onClick={() => (window.location.hash = "admin")}>Platform administration</button>}
        </nav>
        <button className="profile-logout" type="button" onClick={onLogout}>Sign out</button>
      </aside>

      <section className="profile-content">
        <header className="profile-header">
          <div>
            <p>My account</p>
            <h1>{account?.name || "VinnuOS member"}</h1>
          </div>
          <span className="profile-status">Active</span>
        </header>

        <div className="profile-summary">
          <div className="profile-large-avatar">
            {(account?.name || "VU").split(" ").map((part) => part[0]).slice(0, 2).join("")}
          </div>
          <div>
            <h2>{account?.name || "VinnuOS member"}</h2>
            <p>{account?.email || "member@vinnuos.demo"}</p>
            <span>{roleLabels[account?.role] || "Member"}</span>
          </div>
          <button type="button" onClick={() => setEditing((value) => !value)}>{editing ? "Done" : "Edit profile"}</button>
        </div>

        {activeSection === "overview" && (
          <div className="profile-grid">
            <section>
              <p>Personal information</p>
              <h2>Account details</h2>
              <dl>
                <div><dt>Full name</dt><dd>{editing ? <input defaultValue={account?.name} /> : account?.name || "—"}</dd></div>
                <div><dt>Email</dt><dd>{editing ? <input defaultValue={account?.email} /> : account?.email || "—"}</dd></div>
                <div><dt>Role</dt><dd>{roleLabels[account?.role] || "Member"}</dd></div>
                <div><dt>Status</dt><dd>{account?.status || "Active"}</dd></div>
              </dl>
            </section>
            <section>
              <p>Quick actions</p>
              <h2>Manage VinnuOS</h2>
              <div className="profile-actions">
                <button type="button" onClick={() => openSection("saved")}>Saved items</button>
                <button type="button" onClick={onHome}>Explore marketplace</button>
                {account?.role === "retailer" && <button type="button" onClick={openRetailerPortal}>Open retailer portal</button>}
                {account?.role === "platform_admin" && <button type="button" onClick={() => (window.location.hash = "admin")}>Platform dashboard</button>}
              </div>
            </section>
          </div>
        )}

        {activeSection === "information" && (
          <section className="profile-detail-panel">
            <p>Personal information</p><h2>Account details</h2>
            <dl>
              <div><dt>Full name</dt><dd>{account?.name || "—"}</dd></div>
              <div><dt>Email</dt><dd>{account?.email || "—"}</dd></div>
              <div><dt>Account role</dt><dd>{roleLabels[account?.role] || "Member"}</dd></div>
              <div><dt>Account status</dt><dd>{account?.status || "Active"}</dd></div>
            </dl>
          </section>
        )}

        {activeSection === "saved" && (
          <section className="profile-detail-panel">
            <p>Saved items</p><h2>Your wishlist</h2>
            <p className="profile-empty">Your saved products and stores will appear here.</p>
            <button type="button" className="profile-inline-action" onClick={() => (window.location.hash = "wishlist")}>Open wishlist</button>
          </section>
        )}

        {activeSection === "security" && (
          <section className="profile-detail-panel">
            <p>Security</p><h2>Password and sessions</h2>
            <div className="profile-security-row"><div><strong>Password</strong><small>Last changed in account setup</small></div><button type="button">Change password</button></div>
            <div className="profile-security-row"><div><strong>Active session</strong><small>This browser</small></div><button type="button" onClick={onLogout}>Sign out</button></div>
          </section>
        )}

        {activeSection === "store" && account?.role === "retailer" && (
          <section className="profile-detail-panel">
            <p>Retailer account</p><h2>Store management</h2>
            <p className="profile-empty">Open the appropriate portal based on your verification status.</p>
            <button type="button" className="profile-inline-action" onClick={openRetailerPortal}>Open store portal</button>
          </section>
        )}
      </section>
    </main>
  );
}
