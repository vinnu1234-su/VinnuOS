import { retailerData } from "../data";

function points(values) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  return values.map((value, index) => {
    const x = 18 + (index * 584) / (values.length - 1);
    const y = 162 - ((value - min) / range) * 144;
    return `${x},${y}`;
  }).join(" ");
}

function MiniChart() {
  return (
    <svg className="retailer-chart" viewBox="0 0 620 180" role="img" aria-label="Monthly revenue">
      {[36,72,108,144].map((y) => <line key={y} x1="18" y1={y} x2="602" y2={y} className="retailer-chart-grid" />)}
      <polyline points={points(retailerData.revenue)} fill="none" stroke="#315ee7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function RetailerOverview({ onNavigate }) {
  return (
    <div className="retailer-page">
      <div className="retailer-page-heading"><div><p>Store performance</p><h2>Overview</h2></div><button type="button">Export report</button></div>
      <div className="retailer-metrics">
        <article className="retailer-metric"><span>Monthly revenue</span><strong>₹4.92L</strong><small>+14.8% this month</small></article>
        <article className="retailer-metric violet"><span>Total products</span><strong>24</strong><small>5 categories</small></article>
        <article className="retailer-metric amber"><span>Low stock</span><strong>3</strong><small>Needs attention</small></article>
        <article className="retailer-metric green"><span>Customers</span><strong>624</strong><small>+38 this month</small></article>
      </div>
      <div className="retailer-overview-grid">
        <section className="retailer-panel"><div className="retailer-panel-heading"><div><p>Revenue</p><h3>Monthly sales</h3></div><button type="button" onClick={() => onNavigate("erp")}>Open ERP →</button></div><div className="retailer-chart-summary"><strong>₹4,92,000</strong><span>+14.8%</span></div><MiniChart /></section>
        <section className="retailer-panel"><div className="retailer-panel-heading"><div><p>Inventory</p><h3>Stock health</h3></div></div><div className="stock-health"><div><strong>86%</strong><span>Healthy stock</span></div><div><strong>3</strong><span>Low stock</span></div><div><strong>2</strong><span>Returns</span></div></div></section>
      </div>
      <div className="retailer-overview-grid bottom">
        <section className="retailer-panel"><div className="retailer-panel-heading"><div><p>Most viewed</p><h3>Customer favorites</h3></div><button type="button" onClick={() => onNavigate("analytics")}>View analytics →</button></div><div className="top-products">{retailerData.products.slice(0,4).map((product,index)=><div key={product.id}><span>{index+1}</span><strong>{product.name}</strong><small>{[842,719,586,421][index]} views</small></div>)}</div></section>
        <section className="retailer-panel"><div className="retailer-panel-heading"><div><p>POS</p><h3>Recent transactions</h3></div><button type="button" onClick={() => onNavigate("pos")}>Open POS →</button></div></section>
      </div>
    </div>
  );
}
