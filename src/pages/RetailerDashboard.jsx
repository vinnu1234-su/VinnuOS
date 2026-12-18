import { useEffect, useState } from "react";
import RetailerOverview from "../retailer/pages/Overview";
import RetailerDetailPage from "../retailer/pages/DetailPage";

const navigation = [
  ["overview","Overview"],["products","Products"],["inventory","Inventory"],["pos","POS"],["orders","Orders"],["erp","ERP"],["customers","Customers"],["analytics","Analytics"],
];

export default function RetailerDashboard({ account, onHome, onLogout }) {
  const [page, setPage] = useState("overview");
  const [mobileNav, setMobileNav] = useState(false);
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, []);

  function navigate(next) {
    setPage(next);
    setMobileNav(false);
  }

  return (
    <main className="retailer-workspace">
      <aside className={`retailer-sidebar${mobileNav ? " open" : ""}`}>
        <button className="retailer-brand" type="button" onClick={onHome}><span>V</span><strong>VinnuOS</strong></button>
        <p>Retailer workspace</p>
        <nav>{navigation.map(([id,label]) => <button className={page === id ? "active" : ""} type="button" key={id} onClick={() => navigate(id)}>{label}</button>)}</nav>
        <button className="retailer-logout" type="button" onClick={onLogout}>Sign out</button>
      </aside>
      <section className="retailer-content">
        <header className="retailer-header">
          <button className="retailer-mobile-menu" type="button" onClick={() => setMobileNav((open) => !open)}>☰</button>
          <div><p>{account?.status || "Verified retailer"}</p><h1>{account?.name || "Retailer dashboard"}</h1></div>
          <div className="retailer-header-actions"><button type="button" onClick={onHome}>Marketplace</button><span>RS</span></div>
        </header>
        {page === "overview" ? <RetailerOverview onNavigate={navigate} /> : <RetailerDetailPage page={page} onNavigate={navigate} />}
      </section>
    </main>
  );
}

