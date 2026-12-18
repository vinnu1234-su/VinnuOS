import { useMemo, useState } from "react";
import { retailerData } from "../data";

function Table({ columns, rows }) {
  return (
    <div className="retailer-table-wrap">
      <table className="retailer-table">
        <thead><tr>{columns.map((column)=><th key={column}>{column}</th>)}</tr></thead>
        <tbody>{rows.map((row,index)=><tr key={row.id || index}>{Object.entries(row).filter(([key])=>key !== "id").map(([key,value])=><td key={key}>{/status/i.test(key) ? <span className={`retailer-status ${String(value).toLowerCase().replace(" ","-")}`}>{value}</span> : value}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

export default function RetailerDetailPage({ page, onNavigate }) {
  const [search,setSearch]=useState("");
  const [status,setStatus]=useState("all");
  const titleMap={products:"Products",inventory:"Inventory",pos:"POS transactions",orders:"Orders",erp:"ERP records",customers:"Customers",analytics:"Analytics"};
  const rows=useMemo(()=>{
    if(page==="products") return retailerData.products.map(({id,name,category,stock,price,status:rowStatus})=>({id,name,category,stock,price,status:rowStatus}));
    if(page==="inventory") return retailerData.inventory.map(({id,date,product,type,quantity,reason})=>({id,date,product,type,quantity,reason}));
    if(page==="pos"||page==="orders") return retailerData.transactions.map(({id,date,time,customer,items,amount,payment,status:rowStatus})=>({id,date,time,customer,items,amount,payment,status:rowStatus}));
    if(page==="erp") return [{id:"ERP-101",date:"2026-12-18",type:"Purchase",reference:"PO-884",amount:"₹1.8L",status:"Completed"},{id:"ERP-102",date:"2026-12-17",type:"Expense",reference:"EXP-291",amount:"₹24,800",status:"Completed"},{id:"ERP-103",date:"2026-12-15",type:"Return",reference:"RTN-44",amount:"₹6,598",status:"Pending"}];
    if(page==="customers") return retailerData.customers.map(({id,name,orders,spent,lastVisit,segment})=>({id,name,orders,spent,lastVisit,segment}));
    return [{id:"AN-1",metric:"Most viewed product",value:"Sora Lounge Chair",detail:"842 views"},{id:"AN-2",metric:"Highest conversion",value:"Nova 5G Smartphone",detail:"18.4%"},{id:"AN-3",metric:"Peak sales hour",value:"6 PM – 8 PM",detail:"₹68,420"}];
  },[page]);
  const filtered=rows.filter(row=>{
    const text=Object.values(row).join(" ").toLowerCase();
    return text.includes(search.toLowerCase()) && (status==="all" || Object.values(row).some(value=>String(value).toLowerCase()===status));
  });
  const columns=filtered[0]?Object.keys(filtered[0]).filter(key=>key!=="id"):[];
  return (
    <div className="retailer-page">
      <div className="retailer-page-heading"><div><p>Store management</p><h2>{titleMap[page]}</h2></div><button type="button" onClick={()=>onNavigate("overview")}>Back to overview</button></div>
      <section className="retailer-filter-panel">
        <label><span>Search</span><input type="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder={`Search ${titleMap[page].toLowerCase()}...`} /></label>
        <label><span>Status / segment</span><select value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All</option><option value="completed">Completed</option><option value="pending">Pending</option><option value="low stock">Low stock</option><option value="vip">VIP</option></select></label>
      </section>
      <section className="retailer-panel retailer-record-panel"><Table columns={columns} rows={filtered}/>{!filtered.length&&<p className="retailer-empty">No records match these filters.</p>}</section>
    </div>
  );
}
