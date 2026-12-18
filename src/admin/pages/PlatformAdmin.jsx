import { useEffect, useState } from "react";
import { seedDemoAccounts } from "../../data/demoAccounts";

const monthlyRevenue = [42, 48, 45, 58, 62, 69, 74, 71, 83, 88, 96, 104];
const customerGrowth = [180, 210, 245, 278, 320, 355, 398, 442, 489, 530, 576, 624];
const userGrowth = [120, 138, 156, 181, 205, 232, 260, 294, 330, 368, 402, 448];
const shopGrowth = [18, 21, 24, 29, 34, 38, 43, 47, 52, 58, 64, 72];

function linePoints(values, width = 620, height = 220, pad = 18) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  return values.map((value, index) => {
    const x = pad + (index * (width - pad * 2)) / (values.length - 1);
    const y = height - pad - ((value - min) / range) * (height - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

function MiniLineChart({ values, color = "#315ee7", label }) {
  const points = linePoints(values);
  const area = `18,220 ${points} 602,220`;
  return (
    <svg className="admin-chart" viewBox="0 0 620 220" role="img" aria-label={label}>
      {[45, 95, 145, 195].map((y) => <line key={y} x1="18" y1={y} x2="602" y2={y} className="chart-grid" />)}
      <polygon points={area} fill={color} opacity=".08" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {points.split(" ").map((point, index) => {
        if (index !== values.length - 1) return null;
        const [cx, cy] = point.split(",");
        return <circle key={point} cx={cx} cy={cy} r="5" fill="#fff" stroke={color} strokeWidth="3" />;
      })}
    </svg>
  );
}

function MetricCard({ title, value, change, detail, onOpen }) {
  return (
    <article className="admin-metric-card">
      <div className="admin-metric-top">
        <span>{title}</span>
        <button type="button" onClick={onOpen}>View details →</button>
      </div>
      <strong>{value}</strong>
      <div className="admin-metric-bottom"><b>{change}</b><small>{detail}</small></div>
    </article>
  );
}

const transactions = [
  { id: "TXN-1048", date: "2026-12-18", retailer: "Arbor & Oak", customer: "Aarav Sharma", type: "Subscription", amount: 48000, status: "Completed" },
  { id: "TXN-1047", date: "2026-12-17", retailer: "FreshBasket Market", customer: "Meera Nair", type: "Marketplace fee", amount: 18500, status: "Completed" },
  { id: "TXN-1046", date: "2026-12-15", retailer: "Metro Electronics", customer: "Rohan Verma", type: "Subscription", amount: 32000, status: "Completed" },
  { id: "TXN-1045", date: "2026-12-12", retailer: "Urban Living", customer: "Nisha Rao", type: "Marketplace fee", amount: 12750, status: "Pending" },
  { id: "TXN-1044", date: "2026-11-28", retailer: "Arbor & Oak", customer: "Kiran Patel", type: "Subscription", amount: 48000, status: "Completed" },
  { id: "TXN-1043", date: "2026-11-19", retailer: "FreshBasket Market", customer: "Dev S.", type: "Marketplace fee", amount: 14900, status: "Completed" },
  { id: "TXN-1042", date: "2026-10-30", retailer: "Metro Electronics", customer: "Ananya M.", type: "Subscription", amount: 32000, status: "Refunded" },
];

function RevenueDetails({ navigate }) {
  const [filterType, setFilterType] = useState("all");
  const [month, setMonth] = useState("2026-12");
  const [specificDate, setSpecificDate] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filtered = transactions.filter((transaction) => {
    if (filterType === "month" && !transaction.date.startsWith(month)) return false;
    if (filterType === "date" && transaction.date !== specificDate) return false;
    if (filterType === "range" && (!fromDate || !toDate)) return false;
    if (filterType === "range" && (transaction.date < fromDate || transaction.date > toDate)) return false;
    return true;
  });
  const total = filtered.reduce((sum, transaction) => sum + transaction.amount, 0);

  return (
    <div className="admin-detail-page">
      <div className="admin-detail-heading">
        <div><p>Revenue</p><h1>Platform revenue</h1></div>
        <button type="button" onClick={() => navigate("overview")}>Back to overview</button>
      </div>

      <section className="revenue-summary-grid">
        <article><span>Filtered revenue</span><strong>₹{total.toLocaleString("en-IN")}</strong></article>
        <article><span>Transactions</span><strong>{filtered.length}</strong></article>
        <article><span>Completed</span><strong>{filtered.filter((item) => item.status === "Completed").length}</strong></article>
      </section>

      <section className="admin-panel revenue-filters">
        <div className="admin-panel-heading"><div><p>Filter transactions</p><h2>Revenue transactions</h2></div></div>
        <div className="revenue-filter-tabs">
          <button className={filterType === "all" ? "active" : ""} type="button" onClick={() => setFilterType("all")}>All</button>
          <button className={filterType === "month" ? "active" : ""} type="button" onClick={() => setFilterType("month")}>Month</button>
          <button className={filterType === "date" ? "active" : ""} type="button" onClick={() => setFilterType("date")}>Specific date</button>
          <button className={filterType === "range" ? "active" : ""} type="button" onClick={() => setFilterType("range")}>Date range</button>
        </div>
        <div className="revenue-filter-fields">
          {filterType === "month" && <label><span>Month</span><input type="month" value={month} onChange={(event) => setMonth(event.target.value)} /></label>}
          {filterType === "date" && <label><span>Specific date</span><input type="date" value={specificDate} onChange={(event) => setSpecificDate(event.target.value)} /></label>}
          {filterType === "range" && <>
            <label><span>From date</span><input type="date" value={fromDate} onChange={(event) => setFromDate(event.target.value)} /></label>
            <label><span>To date</span><input type="date" value={toDate} onChange={(event) => setToDate(event.target.value)} /></label>
          </>}
        </div>

        <div className="transaction-table-wrap">
          <table className="transaction-table">
            <thead><tr><th>Transaction</th><th>Date</th><th>Retailer</th><th>Customer</th><th>Type</th><th>Status</th><th>Amount</th></tr></thead>
            <tbody>
              {filtered.length ? filtered.map((transaction) => (
                <tr key={transaction.id}>
                  <td><strong>{transaction.id}</strong></td>
                  <td>{transaction.date}</td>
                  <td>{transaction.retailer}</td>
                  <td>{transaction.customer}</td>
                  <td>{transaction.type}</td>
                  <td><span className={`transaction-status ${transaction.status.toLowerCase()}`}>{transaction.status}</span></td>
                  <td><strong>₹{transaction.amount.toLocaleString("en-IN")}</strong></td>
                </tr>
              )) : (
                <tr><td colSpan="7" className="transaction-empty">No transactions match these filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

const capturedUsers = [
  { id:"user-1", name:"Aarav Sharma", email:"aarav@vinnuos.demo", username:"aarav.s", password:"User@123", phone:"+91 98765 43210", nationality:"Indian", city:"Bengaluru", country:"India", latitude:"12.9716", longitude:"77.5946", browser:"Chrome 131", browserDetails:"Windows 11 · 1920×1080 · Desktop", ip:"103.21.58.142", timezone:"Asia/Kolkata", joined:"2026-11-08", status:"Active", lastSeen:"Today, 10:42 AM" },
  { id:"user-2", name:"Meera Nair", email:"meera@vinnuos.demo", username:"meera.nair", password:"User@123", phone:"+91 98470 11220", nationality:"Indian", city:"Kochi", country:"India", latitude:"9.9312", longitude:"76.2673", browser:"Safari 18", browserDetails:"iOS 18 · 390×844 · Mobile", ip:"49.207.18.64", timezone:"Asia/Kolkata", joined:"2026-11-12", status:"Active", lastSeen:"Yesterday, 8:16 PM" },
  { id:"user-6", name:"Rohan Verma", email:"rohan.verma@example.com", username:"rohanv", password:"Rohan@2026", phone:"+91 98990 77123", nationality:"Indian", city:"New Delhi", country:"India", latitude:"28.6139", longitude:"77.2090", browser:"Chrome 131", browserDetails:"Android 15 · 412×915 · Mobile", ip:"152.58.44.91", timezone:"Asia/Kolkata", joined:"2026-12-01", status:"Active", lastSeen:"Today, 9:05 AM" },
  { id:"user-7", name:"Nisha Rao", email:"nisha.rao@example.com", username:"nisharao", password:"Nisha@2026", phone:"+91 99801 33445", nationality:"Indian", city:"Mumbai", country:"India", latitude:"19.0760", longitude:"72.8777", browser:"Chrome 131", browserDetails:"Windows 11 · 1366×768 · Desktop", ip:"106.215.33.18", timezone:"Asia/Kolkata", joined:"2026-12-03", status:"Active", lastSeen:"Dec 17, 2026" },
  { id:"user-8", name:"Daniel James", email:"daniel.james@example.com", username:"danielj", password:"Daniel@2026", phone:"+1 415 555 0148", nationality:"American", city:"San Francisco", country:"United States", latitude:"37.7749", longitude:"-122.4194", browser:"Firefox 133", browserDetails:"macOS 15 · 1440×900 · Desktop", ip:"172.58.19.44", timezone:"America/Los_Angeles", joined:"2026-12-06", status:"Inactive", lastSeen:"Dec 14, 2026" },
  { id:"user-9", name:"Aisha Khan", email:"aisha.khan@example.com", username:"aishak", password:"Aisha@2026", phone:"+971 50 123 4567", nationality:"Emirati", city:"Dubai", country:"United Arab Emirates", latitude:"25.2048", longitude:"55.2708", browser:"Chrome 131", browserDetails:"Android 14 · 393×851 · Mobile", ip:"94.200.18.22", timezone:"Asia/Dubai", joined:"2026-12-09", status:"Active", lastSeen:"Today, 7:31 AM" },
].map((user, index) => ({
  ...user,
  browserName: user.browser?.startsWith("Safari") ? "Safari" : user.browser?.startsWith("Firefox") ? "Firefox" : "Chrome",
  browserVersion: user.browser?.match(/\d+/)?.[0] || "Unknown",
  browserEngine: user.browser?.startsWith("Safari") ? "WebKit" : "Blink",
  os: user.browserDetails?.includes("iOS") ? "iOS" : user.browserDetails?.includes("Android") ? "Android" : user.browserDetails?.includes("macOS") ? "macOS" : "Windows",
  osVersion: user.browserDetails?.match(/(?:iOS|Android|macOS|Windows)\s+[^·]+/)?.[0]?.split(/\s+/).slice(1).join(" ") || "Unknown",
  deviceType: user.browserDetails?.includes("Mobile") ? "Mobile" : "Desktop",
  devicePlatform: user.browserDetails?.includes("Android") ? "Android" : user.browserDetails?.includes("iOS") ? "iOS" : user.browserDetails?.includes("macOS") ? "macOS" : "Windows",
  publicIp: user.ip,
  network: ["Jio Fiber", "Airtel Broadband", "Vodafone", "Comcast", "Du"][index % 5],
  networkCountry: user.country,
  networkRegion: user.city,
  countryCode: user.country === "United States" ? "US" : user.country === "United Arab Emirates" ? "AE" : "IN",
  state: user.city === "Bengaluru" ? "Karnataka" : user.city === "Kochi" ? "Kerala" : user.city === "New Delhi" ? "Delhi" : user.city === "Mumbai" ? "Maharashtra" : user.city === "Dubai" ? "Dubai" : "California",
  postalCode: ["560001","682001","110001","400001","94105","00000"][index],
  gpsCoordinates: `${user.latitude}, ${user.longitude}`,
  currency: user.country === "United States" ? "USD" : user.country === "United Arab Emirates" ? "AED" : "INR",
  pageVisitsMost: ["Home", "Product details", "Search", "Store details", "Categories"][index % 5],
  sessionDuration: ["8m 42s","14m 18s","6m 09s","22m 31s","11m 44s","3m 56s"][index],
  cartActivity: ["2 items · 1 abandoned","1 item · checkout started","Empty","3 items · saved","0 items","2 items · checkout started"][index],
  productsMostViewed: ["Sora Lounge Chair","Nova 5G Smartphone","Fresh harvest basket","Dune table lamp","Sora Lounge Chair","Nova 5G Smartphone"][index],
  clicks: [184,243,91,318,126,205][index],
  userId: user.id,
}));

const retailerCustomers = [
  { id:"customer-1", name:"Arbor & Oak", email:"arbor@vinnuos.demo", phone:"+91 98765 22010", username:"arboroak", password:"Retail@123", storeName:"Arbor & Oak", category:"Furniture", owner:"Vikram S.", address:"12 Indiranagar Main Road, Bengaluru", city:"Bengaluru", country:"India", latitude:"12.9784", longitude:"77.6408", nationality:"Indian", status:"Verified", joined:"2026-09-18", browser:"Chrome 131", device:"Windows 11 · 1440×900", ip:"103.21.58.120" },
  { id:"customer-2", name:"FreshBasket Market", email:"freshbasket@vinnuos.demo", phone:"+91 98450 88120", username:"freshbasket", password:"Retail@123", storeName:"FreshBasket Market", category:"Groceries", owner:"Anita Rao", address:"8 Residency Road, Bengaluru", city:"Bengaluru", country:"India", latitude:"12.9719", longitude:"77.5970", nationality:"Indian", status:"Verified", joined:"2026-10-02", browser:"Safari 18", device:"macOS 15 · 1728×1117", ip:"49.207.18.90" },
  { id:"customer-3", name:"Metro Electronics", email:"metro@vinnuos.demo", phone:"+91 98990 77123", username:"metroelectronics", password:"Retail@123", storeName:"Metro Electronics", category:"Electronics", owner:"Rohan Verma", address:"44 MG Road, Bengaluru", city:"Bengaluru", country:"India", latitude:"12.9756", longitude:"77.6069", nationality:"Indian", status:"Pending", joined:"2026-11-21", browser:"Chrome 131", device:"Android 15 · 412×915", ip:"152.58.44.91" },
  { id:"customer-4", name:"Urban Living Furniture", email:"urbanliving@vinnuos.demo", phone:"+91 99800 44321", username:"urbanliving", password:"Retail@123", storeName:"Urban Living Furniture", category:"Furniture", owner:"Neha Kapoor", address:"21 12th Main, Koramangala", city:"Bengaluru", country:"India", latitude:"12.9352", longitude:"77.6245", nationality:"Indian", status:"Pending", joined:"2026-12-04", browser:"Edge 131", device:"Windows 11 · 1366×768", ip:"106.215.33.18" },
];

const shops = [
  { id:"shop-1", name:"Arbor & Oak", category:"Furniture", status:"Verified", address:"12 Indiranagar Main Road, Bengaluru", city:"Bengaluru", latitude:"12.9784", longitude:"77.6408", retailerId:"customer-1", customers:["Aarav Sharma","Nisha Rao","Daniel James"], orders:184, revenue:"₹12.8L" },
  { id:"shop-2", name:"FreshBasket Market", category:"Groceries", status:"Verified", address:"8 Residency Road, Bengaluru", city:"Bengaluru", latitude:"12.9719", longitude:"77.5970", retailerId:"customer-2", customers:["Meera Nair","Rohan Verma","Aisha Khan"], orders:326, revenue:"₹8.4L" },
  { id:"shop-3", name:"Metro Electronics", category:"Electronics", status:"Pending", address:"44 MG Road, Bengaluru", city:"Bengaluru", latitude:"12.9756", longitude:"77.6069", retailerId:"customer-3", customers:["Aarav Sharma","Rohan Verma"], orders:96, revenue:"₹6.1L" },
  { id:"shop-4", name:"Urban Living Furniture", category:"Furniture", status:"Pending", address:"21 12th Main, Koramangala", city:"Bengaluru", latitude:"12.9352", longitude:"77.6245", retailerId:"customer-4", customers:["Nisha Rao","Meera Nair"], orders:71, revenue:"₹4.7L" },
];

function UsersDetails({ navigate, selectedId }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [nationality, setNationality] = useState("all");

  const nationalities = [...new Set(capturedUsers.map((user) => user.nationality))];
  const filteredUsers = capturedUsers.filter((user) => {
    const matchesSearch = `${user.name} ${user.email} ${user.username} ${user.phone}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === "all" || user.status === status;
    const matchesNationality = nationality === "all" || user.nationality === nationality;
    return matchesSearch && matchesStatus && matchesNationality;
  });
  const selectedUser = capturedUsers.find((user) => user.id === selectedId);

  if (selectedUser) {
    return (
      <div className="admin-detail-page">
        <div className="admin-detail-heading">
          <div><p>User details</p><h1>{selectedUser.name}</h1></div>
          <button type="button" onClick={() => navigate("users")}>Back to users</button>
        </div>
        <div className="user-detail-layout">
          <section className="admin-panel user-profile-panel">
            <div className="user-detail-avatar">{selectedUser.name.split(" ").map((part) => part[0]).slice(0,2).join("")}</div>
            <h2>{selectedUser.name}</h2>
            <p>@{selectedUser.username}</p>
            <span className={selectedUser.status === "Active" ? "verified-status" : "pending-status"}>{selectedUser.status}</span>
          </section>
          <section className="admin-panel user-info-panel">
            <div className="admin-panel-heading"><div><p>Account</p><h2>Registration information</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Full name</span><strong>{selectedUser.name}</strong></div>
              <div><span>Username</span><strong>{selectedUser.username}</strong></div>
              <div><span>Email</span><strong>{selectedUser.email}</strong></div>
              <div><span>Phone number</span><strong>{selectedUser.phone}</strong></div>
              <div><span>Password</span><strong>{selectedUser.password}</strong></div>
              <div><span>Nationality</span><strong>{selectedUser.nationality}</strong></div>
              <div><span>Joined</span><strong>{selectedUser.joined}</strong></div>
              <div><span>Last seen</span><strong>{selectedUser.lastSeen}</strong></div>
            </div>
          </section>
          <section className="admin-panel user-location-panel">
            <div className="admin-panel-heading"><div><p>Location</p><h2>Captured location details</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Public IP address</span><strong>{selectedUser.publicIp}</strong></div>
              <div><span>Network</span><strong>{selectedUser.network}</strong></div>
              <div><span>Network country</span><strong>{selectedUser.networkCountry}</strong></div>
              <div><span>Network region</span><strong>{selectedUser.networkRegion}</strong></div>
              <div><span>Country</span><strong>{selectedUser.country}</strong></div>
              <div><span>Country code</span><strong>{selectedUser.countryCode}</strong></div>
              <div><span>State / region</span><strong>{selectedUser.state}</strong></div>
              <div><span>City</span><strong>{selectedUser.city}</strong></div>
              <div><span>Postal code</span><strong>{selectedUser.postalCode}</strong></div>
              <div><span>Latitude</span><strong>{selectedUser.latitude}</strong></div>
              <div><span>Longitude</span><strong>{selectedUser.longitude}</strong></div>
              <div><span>GPS coordinates</span><strong>{selectedUser.gpsCoordinates}</strong></div>
              <div><span>Timezone</span><strong>{selectedUser.timezone}</strong></div>
              <div><span>Currency</span><strong>{selectedUser.currency}</strong></div>
            </div>
          </section>
          <section className="admin-panel user-device-panel">
            <div className="admin-panel-heading"><div><p>Device</p><h2>Browser and device details</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Browser name</span><strong>{selectedUser.browserName}</strong></div>
              <div><span>Browser version</span><strong>{selectedUser.browserVersion}</strong></div>
              <div><span>Browser engine</span><strong>{selectedUser.browserEngine}</strong></div>
              <div><span>Operating system</span><strong>{selectedUser.os}</strong></div>
              <div><span>OS version</span><strong>{selectedUser.osVersion}</strong></div>
              <div><span>Device type</span><strong>{selectedUser.deviceType}</strong></div>
              <div><span>Device platform</span><strong>{selectedUser.devicePlatform}</strong></div>
              <div><span>Device / screen</span><strong>{selectedUser.browserDetails}</strong></div>
              <div><span>Public IP address</span><strong>{selectedUser.publicIp}</strong></div>
              <div><span>Timezone</span><strong>{selectedUser.timezone}</strong></div>
            </div>
          </section>
          <section className="admin-panel user-device-panel">
            <div className="admin-panel-heading"><div><p>Activity</p><h2>Usage and engagement</h2></div></div>
            <div className="detail-info-grid">
              <div><span>User ID</span><strong>{selectedUser.userId}</strong></div>
              <div><span>Last used</span><strong>{selectedUser.lastSeen}</strong></div>
              <div><span>Most visited page</span><strong>{selectedUser.pageVisitsMost}</strong></div>
              <div><span>Session duration</span><strong>{selectedUser.sessionDuration}</strong></div>
              <div><span>Cart activity</span><strong>{selectedUser.cartActivity}</strong></div>
              <div><span>Most viewed products</span><strong>{selectedUser.productsMostViewed}</strong></div>
              <div><span>Total clicks</span><strong>{selectedUser.clicks}</strong></div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-detail-page">
      <div className="admin-detail-heading"><div><p>Users</p><h1>Registered users</h1></div><button type="button" onClick={() => navigate("overview")}>Back to overview</button></div>
      <section className="admin-panel user-filter-panel">
        <div className="admin-panel-heading"><div><p>Filter users</p><h2>{filteredUsers.length} of {capturedUsers.length} users</h2></div></div>
        <div className="admin-filter-grid">
          <label><span>Search</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, username, email or phone" /></label>
          <label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option>Active</option><option>Inactive</option></select></label>
          <label><span>Nationality</span><select value={nationality} onChange={(event) => setNationality(event.target.value)}><option value="all">All nationalities</option>{nationalities.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </section>
      <section className="admin-panel admin-detail-table">
        <div className="admin-table user-admin-table">
          {filteredUsers.map((user) => (
            <button className="admin-table-row user-admin-row" type="button" key={user.id} onClick={() => navigate("users", user.id)}>
              <div><strong>{user.name}</strong><small>{user.email} · @{user.username}</small></div>
              <span>{user.nationality}</span>
              <span className={user.status === "Active" ? "verified-status" : "pending-status"}>{user.status}</span>
              <b>View details →</b>
            </button>
          ))}
        </div>
        {!filteredUsers.length && <p className="admin-empty">No users match these filters.</p>}
      </section>
    </div>
  );
}

function CustomersDetails({ navigate, selectedId }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const categories = [...new Set(retailerCustomers.map((item) => item.category))];
  const filtered = retailerCustomers.filter((item) =>
    `${item.name} ${item.email} ${item.owner} ${item.storeName}`.toLowerCase().includes(search.toLowerCase())
    && (status === "all" || item.status === status)
    && (category === "all" || item.category === category),
  );
  const selected = retailerCustomers.find((item) => item.id === selectedId);

  if (selected) {
    return (
      <div className="admin-detail-page">
        <div className="admin-detail-heading"><div><p>Customer / retailer details</p><h1>{selected.name}</h1></div><button type="button" onClick={() => navigate("customers")}>Back to customers</button></div>
        <div className="user-detail-layout">
          <section className="admin-panel user-profile-panel">
            <div className="user-detail-avatar">{selected.name.split(" ").map((part) => part[0]).slice(0,2).join("")}</div>
            <h2>{selected.storeName}</h2><p>@{selected.username}</p>
            <span className={selected.status === "Verified" ? "verified-status" : "pending-status"}>{selected.status}</span>
          </section>
          <section className="admin-panel user-info-panel">
            <div className="admin-panel-heading"><div><p>Registration</p><h2>Submitted account details</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Store / business name</span><strong>{selected.storeName}</strong></div>
              <div><span>Business category</span><strong>{selected.category}</strong></div>
              <div><span>Owner / contact name</span><strong>{selected.owner}</strong></div>
              <div><span>Business phone</span><strong>{selected.phone}</strong></div>
              <div><span>Email</span><strong>{selected.email}</strong></div>
              <div><span>Username</span><strong>{selected.username}</strong></div>
              <div><span>Password</span><strong>{selected.password}</strong></div>
              <div><span>Joined</span><strong>{selected.joined}</strong></div>
            </div>
          </section>
          <section className="admin-panel user-location-panel">
            <div className="admin-panel-heading"><div><p>Store location</p><h2>Address and coordinates</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Address</span><strong>{selected.address}</strong></div>
              <div><span>City / country</span><strong>{selected.city}, {selected.country}</strong></div>
              <div><span>Latitude</span><strong>{selected.latitude}</strong></div>
              <div><span>Longitude</span><strong>{selected.longitude}</strong></div>
            </div>
          </section>
          <section className="admin-panel user-device-panel">
            <div className="admin-panel-heading"><div><p>Registration device</p><h2>Browser and IP details</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Browser</span><strong>{selected.browser}</strong></div>
              <div><span>Device</span><strong>{selected.device}</strong></div>
              <div><span>IP address</span><strong>{selected.ip}</strong></div>
              <div><span>Nationality</span><strong>{selected.nationality}</strong></div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-detail-page">
      <div className="admin-detail-heading"><div><p>Customers</p><h1>Retailer customers</h1></div><button type="button" onClick={() => navigate("overview")}>Back to overview</button></div>
      <section className="admin-panel user-filter-panel">
        <div className="admin-panel-heading"><div><p>Filter customers</p><h2>{filtered.length} of {retailerCustomers.length} records</h2></div></div>
        <div className="admin-filter-grid">
          <label><span>Search</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Store, owner or email" /></label>
          <label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option>Verified</option><option>Pending</option></select></label>
          <label><span>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </section>
      <section className="admin-panel admin-detail-table">
        <div className="admin-table user-admin-table">
          {filtered.map((item) => (
            <button className="admin-table-row user-admin-row" type="button" key={item.id} onClick={() => navigate("customers", item.id)}>
              <div><strong>{item.storeName}</strong><small>{item.owner} · {item.email}</small></div>
              <span>{item.category}</span>
              <span className={item.status === "Verified" ? "verified-status" : "pending-status"}>{item.status}</span>
              <b>View details →</b>
            </button>
          ))}
        </div>
        {!filtered.length && <p className="admin-empty">No customers match these filters.</p>}
      </section>
    </div>
  );
}

function ShopsDetails({ navigate, selectedId }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const categories = [...new Set(shops.map((item) => item.category))];
  const filtered = shops.filter((item) =>
    `${item.name} ${item.address} ${item.category}`.toLowerCase().includes(search.toLowerCase())
    && (status === "all" || item.status === status)
    && (category === "all" || item.category === category),
  );
  const selected = shops.find((item) => item.id === selectedId);
  const retailer = selected ? retailerCustomers.find((item) => item.id === selected.retailerId) : null;

  if (selected) {
    return (
      <div className="admin-detail-page">
        <div className="admin-detail-heading"><div><p>Shop details</p><h1>{selected.name}</h1></div><button type="button" onClick={() => navigate("shops")}>Back to shops</button></div>
        <div className="user-detail-layout">
          <section className="admin-panel user-profile-panel">
            <div className="user-detail-avatar">{selected.name.split(" ").map((part) => part[0]).slice(0,2).join("")}</div>
            <h2>{selected.name}</h2><p>{selected.category}</p><span className={selected.status === "Verified" ? "verified-status" : "pending-status"}>{selected.status}</span>
          </section>
          <section className="admin-panel user-info-panel">
            <div className="admin-panel-heading"><div><p>Shop</p><h2>Store information</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Store address</span><strong>{selected.address}</strong></div>
              <div><span>City</span><strong>{selected.city}</strong></div>
              <div><span>Latitude</span><strong>{selected.latitude}</strong></div>
              <div><span>Longitude</span><strong>{selected.longitude}</strong></div>
              <div><span>Orders</span><strong>{selected.orders}</strong></div>
              <div><span>Revenue</span><strong>{selected.revenue}</strong></div>
            </div>
          </section>
          {retailer && (
            <section className="admin-panel user-location-panel">
              <div className="admin-panel-heading"><div><p>Connected retailer / customer</p><h2>{retailer.name}</h2></div></div>
              <div className="detail-info-grid">
                <div><span>Owner</span><strong>{retailer.owner}</strong></div>
                <div><span>Email</span><strong>{retailer.email}</strong></div>
                <div><span>Phone</span><strong>{retailer.phone}</strong></div>
                <div><span>Username</span><strong>{retailer.username}</strong></div>
                <div><span>IP address</span><strong>{retailer.ip}</strong></div>
                <div><span>Verification</span><strong>{retailer.status}</strong></div>
              </div>
            </section>
          )}
          <section className="admin-panel user-device-panel">
            <div className="admin-panel-heading"><div><p>Connected customers</p><h2>{selected.customers.length} linked users</h2></div></div>
            <div className="linked-customers">{selected.customers.map((customer) => <span key={customer}>{customer}</span>)}</div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-detail-page">
      <div className="admin-detail-heading"><div><p>Shops & retailers</p><h1>All shops</h1></div><button type="button" onClick={() => navigate("overview")}>Back to overview</button></div>
      <section className="admin-panel user-filter-panel">
        <div className="admin-panel-heading"><div><p>Filter shops</p><h2>{filtered.length} of {shops.length} stores</h2></div></div>
        <div className="admin-filter-grid">
          <label><span>Search</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Store, address or category" /></label>
          <label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option>Verified</option><option>Pending</option></select></label>
          <label><span>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </section>
      <section className="admin-panel admin-detail-table">
        <div className="admin-table user-admin-table">
          {filtered.map((shop) => (
            <button className="admin-table-row user-admin-row" type="button" key={shop.id} onClick={() => navigate("shops", shop.id)}>
              <div><strong>{shop.name}</strong><small>{shop.address}</small></div>
              <span>{shop.category}</span>
              <span className={shop.status === "Verified" ? "verified-status" : "pending-status"}>{shop.status}</span>
              <b>View shop →</b>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function SettingsDetails({ onLogout }) {
  const [theme, setTheme] = useState(localStorage.getItem("vinnuos-admin-theme") || "light");
  const [notifications, setNotifications] = useState(true);
  function saveTheme(value) {
    setTheme(value);
    localStorage.setItem("vinnuos-admin-theme", value);
  }
  return (
    <div className="admin-detail-page">
      <div className="admin-detail-heading"><div><p>Administration</p><h1>Settings</h1></div></div>
      <div className="settings-grid">
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><p>Profile</p><h2>Edit admin profile</h2></div></div>
          <div className="settings-form"><label><span>Name</span><input defaultValue="VinnuOS Platform Admin" /></label><label><span>Email</span><input defaultValue="admin@vinnuos.demo" /></label><button type="button">Save profile</button></div>
        </section>
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><p>Account</p><h2>Account configuration</h2></div></div>
          <div className="settings-form"><label><span>Username</span><input defaultValue="platform_admin" /></label><label><span>Password</span><input type="password" defaultValue="Admin@123" /></label><button type="button">Update account</button></div>
        </section>
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><p>Notifications</p><h2>Notification preferences</h2></div></div>
          <label className="settings-toggle"><span>Platform notifications</span><input type="checkbox" checked={notifications} onChange={(event) => setNotifications(event.target.checked)} /></label>
          <label className="settings-toggle"><span>Retailer verification alerts</span><input type="checkbox" defaultChecked /></label>
        </section>
        <section className="admin-panel">
          <div className="admin-panel-heading"><div><p>Appearance</p><h2>Theme</h2></div></div>
          <div className="theme-options"><button className={theme === "light" ? "active" : ""} type="button" onClick={() => saveTheme("light")}>Light</button><button className={theme === "dark" ? "active" : ""} type="button" onClick={() => saveTheme("dark")}>Dark</button><button className={theme === "system" ? "active" : ""} type="button" onClick={() => saveTheme("system")}>System</button></div>
        </section>
        <section className="admin-panel settings-session"><div><p>Session</p><h2>Sign out of the platform</h2></div><button type="button" onClick={onLogout}>Logout</button></section>
      </div>
    </div>
  );
}

const verificationApplications = [
  { id:"vr-1", name:"Metro Electronics", email:"metro@vinnuos.demo", phone:"+91 98990 77123", owner:"Rohan Verma", username:"metroelectronics", category:"Electronics", storeAddress:"44 MG Road, Bengaluru", city:"Bengaluru", pin:"560001", maps:"https://maps.google.com/?q=12.9756,77.6069", latitude:"12.9756", longitude:"77.6069", documents:["Business-registration.pdf","Owner-ID.pdf","Store-address-proof.pdf"], photos:["/images/normalized/stores/electronics.png","/images/normalized/products/phone.png"] },
  { id:"vr-2", name:"Urban Living Furniture", email:"urbanliving@vinnuos.demo", phone:"+91 99800 44321", owner:"Neha Kapoor", username:"urbanliving", category:"Furniture", storeAddress:"21 12th Main, Koramangala", city:"Bengaluru", pin:"560034", maps:"https://maps.google.com/?q=12.9352,77.6245", latitude:"12.9352", longitude:"77.6245", documents:["Business-registration.pdf","Owner-ID.pdf","Store-address-proof.pdf"], photos:["/images/normalized/stores/furniture.png","/images/normalized/products/chair.png"] },
  { id:"vr-3", name:"Daily Needs Pharmacy", email:"dailyneeds@vinnuos.demo", phone:"+91 98450 77221", owner:"Mehul Shah", username:"dailyneeds", category:"Health & Pharmacy", storeAddress:"18 Brigade Road, Bengaluru", city:"Bengaluru", pin:"560025", maps:"https://maps.google.com/?q=12.9718,77.6101", latitude:"12.9718", longitude:"77.6101", documents:["Business-registration.pdf","Owner-ID.pdf","Store-address-proof.pdf"], photos:["/images/normalized/stores/groceries.png"] },
];

function VerificationDetails({ navigate, selectedId }) {
  const [applications, setApplications] = useState(verificationApplications);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const selected = applications.find((item) => item.id === selectedId);
  const categories = [...new Set(applications.map((item) => item.category))];
  const filtered = applications.filter((item) =>
    `${item.name} ${item.owner} ${item.email} ${item.city}`.toLowerCase().includes(search.toLowerCase())
    && (category === "all" || item.category === category),
  );

  function verifyApplication(id) {
    setApplications((current) => current.filter((item) => item.id !== id));
    navigate("verification");
  }

  function deleteApplication(id) {
    setApplications((current) => current.filter((item) => item.id !== id));
    navigate("verification");
  }

  if (selected) {
    return (
      <div className="admin-detail-page">
        <div className="admin-detail-heading"><div><p>Retailer verification</p><h1>{selected.name}</h1></div><button type="button" onClick={() => navigate("verification")}>Back to verification</button></div>
        <div className="verification-detail-actions">
          <button className="verify-action" type="button" onClick={() => verifyApplication(selected.id)}>Verify retailer</button>
          <button className="delete-action" type="button" onClick={() => deleteApplication(selected.id)}>Delete application</button>
        </div>
        <div className="verification-detail-layout">
          <section className="admin-panel">
            <div className="admin-panel-heading"><div><p>Store details</p><h2>Submitted information</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Store / business name</span><strong>{selected.name}</strong></div>
              <div><span>Business category</span><strong>{selected.category}</strong></div>
              <div><span>Owner / contact name</span><strong>{selected.owner}</strong></div>
              <div><span>Email</span><strong>{selected.email}</strong></div>
              <div><span>Business phone</span><strong>{selected.phone}</strong></div>
              <div><span>Username</span><strong>{selected.username}</strong></div>
            </div>
          </section>
          <section className="admin-panel">
            <div className="admin-panel-heading"><div><p>Location</p><h2>Exact store location</h2></div></div>
            <div className="detail-info-grid">
              <div><span>Address</span><strong>{selected.storeAddress}</strong></div>
              <div><span>City</span><strong>{selected.city}</strong></div>
              <div><span>PIN code</span><strong>{selected.pin}</strong></div>
              <div><span>Latitude</span><strong>{selected.latitude}</strong></div>
              <div><span>Longitude</span><strong>{selected.longitude}</strong></div>
            </div>
            <a className="directions-button" href={selected.maps} target="_blank" rel="noreferrer">View exact location →</a>
          </section>
          <section className="admin-panel verification-files">
            <div className="admin-panel-heading"><div><p>Documents</p><h2>Submitted documents</h2></div></div>
            <div className="verification-file-list">
              {selected.documents.map((document) => (
                <button type="button" key={document}><span>PDF</span><strong>{document}</strong><small>View document</small></button>
              ))}
            </div>
          </section>
          <section className="admin-panel verification-photos">
            <div className="admin-panel-heading"><div><p>Store photos</p><h2>Submitted images</h2></div></div>
            <div className="verification-photo-grid">
              {selected.photos.map((photo) => <button type="button" key={photo}><img src={photo} alt="Submitted store" /></button>)}
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-detail-page">
      <div className="admin-detail-heading"><div><p>Verification</p><h1>Retailer applications</h1></div><button type="button" onClick={() => navigate("overview")}>Back to overview</button></div>
      <section className="admin-panel user-filter-panel">
        <div className="admin-panel-heading"><div><p>Filter applications</p><h2>{filtered.length} pending applications</h2></div></div>
        <div className="admin-filter-grid">
          <label><span>Search</span><input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Store, owner or email" /></label>
          <label><span>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}><option value="all">All categories</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
        </div>
      </section>
      <section className="admin-panel admin-detail-table">
        <div className="admin-table user-admin-table">
          {filtered.map((item) => (
            <button className="admin-table-row user-admin-row" type="button" key={item.id} onClick={() => navigate("verification", item.id)}>
              <div><strong>{item.name}</strong><small>{item.owner} · {item.email}</small></div>
              <span>{item.category}</span><span className="pending-status">Pending</span><b>View application →</b>
            </button>
          ))}
        </div>
        {!filtered.length && <p className="admin-empty">No applications match these filters.</p>}
      </section>
    </div>
  );
}

function renderDetailPage(page, context) {
  const titles = {
    revenue: ["Revenue", "Platform revenue", monthlyRevenue],
    customers: ["Customers", "Customer accounts", customerGrowth],
    users: ["Users", "Registered users", userGrowth],
    shops: ["Shops & retailers", "Active shops", shopGrowth],
    verification: ["Verification", "Retailer verification", [pendingCount(context.pending), ...shopGrowth.slice(-5)]],
  };
  const [label, heading, values] = titles[page] || ["Overview", "Platform", []];
  const rows = page === "users" ? context.accounts.filter((item) => item.role === "user")
    : page === "customers" ? context.accounts.filter((item) => item.role === "user")
      : page === "shops" ? context.accounts.filter((item) => item.role === "retailer")
        : page === "verification" ? context.pending
          : [];

  if (page === "revenue") {
    return <RevenueDetails navigate={context.navigate} />;
  }
  if (page === "users") {
    return <UsersDetails navigate={context.navigate} selectedId={context.selectedId} />;
  }
  if (page === "customers") {
    return <CustomersDetails navigate={context.navigate} selectedId={context.selectedId} />;
  }
  if (page === "shops") {
    return <ShopsDetails navigate={context.navigate} selectedId={context.selectedId} />;
  }
  if (page === "settings") {
    return <SettingsDetails onLogout={context.onLogout} />;
  }
  if (page === "verification") {
    return <VerificationDetails navigate={context.navigate} selectedId={context.selectedId} />;
  }

  return (
    <div className="admin-detail-page">
      <div className="admin-detail-heading"><div><p>{label}</p><h1>{heading}</h1></div><button type="button" onClick={() => context.navigate("overview")}>Back to overview</button></div>
      {rows.length > 0 ? (
        <section className="admin-panel admin-detail-table">
          <div className="admin-panel-heading"><div><p>Records</p><h2>{heading}</h2></div></div>
          <div className="admin-table">
            {rows.map((item) => (
              <div className="admin-table-row" key={item.id}>
                <div><strong>{item.name}</strong><small>{item.email}</small></div>
                <span className={item.status === "pending" ? "pending-status" : "verified-status"}>{item.status || item.role}</span>
                <button type="button">View</button>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="admin-panel admin-detail-table">
          <div className="admin-panel-heading"><div><p>Revenue records</p><h2>Monthly revenue summary</h2></div></div>
          <div className="revenue-breakdown">
            {["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"].map((month, index) => (
              <div key={month}><span>{month}</span><strong>₹{monthlyRevenue[index]}L</strong></div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function pendingCount(pending) {
  return pending?.length || 0;
}

export default function PlatformAdmin({ onHome, onLogout, onNavigate, initialPage = "overview", selectedId }) {
  const [active, setActive] = useState(initialPage);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setActive(initialPage);
    const content = document.querySelector(".admin-content");
    if (content) content.scrollTop = 0;
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [initialPage, selectedId]);
  const accounts = seedDemoAccounts();
  const users = accounts.filter((account) => account.role === "user");
  const retailers = accounts.filter((account) => account.role === "retailer");
  const verified = retailers.filter((account) => account.status === "verified");
  const pending = retailers.filter((account) => account.status === "pending");

  function navigate(page, id) {
    setActive(page);
    onNavigate(page, id);
  }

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
        <nav>
          <button className={active === "overview" ? "active" : ""} type="button" onClick={() => navigate("overview")}>Overview</button>
          <button className={active === "revenue" ? "active" : ""} type="button" onClick={() => navigate("revenue")}>Revenue</button>
          <button className={active === "users" ? "active" : ""} type="button" onClick={() => navigate("users")}>Users</button>
          <button className={active === "customers" ? "active" : ""} type="button" onClick={() => navigate("customers")}>Customers</button>
          <button className={active === "shops" ? "active" : ""} type="button" onClick={() => navigate("shops")}>Shops & retailers</button>
          <button className={active === "verification" ? "active" : ""} type="button" onClick={() => navigate("verification")}>Verification</button>
          <button className={active === "settings" ? "active" : ""} type="button" onClick={() => navigate("settings")}>Settings</button>
        </nav>
        <button className="admin-signout" type="button" onClick={onLogout}>Sign out</button>
      </aside>

      <section className="admin-content">
        <header className="admin-header">
          <div><p>Platform overview</p><h1>Good morning, Admin</h1></div>
          <div className="admin-header-actions">
            <button type="button" onClick={onHome}>View marketplace</button>
            <button type="button" className="admin-profile">PA</button>
          </div>
        </header>

        {active !== "overview" ? renderDetailPage(active, { accounts, users, retailers, verified, pending, navigate, selectedId, onLogout }) : (
          <>
        <div className="admin-metric-grid">
          <MetricCard title="Platform revenue" value="₹18.4L" change="+18.2%" detail="vs last month" onOpen={() => navigate("revenue")} />
          <MetricCard title="Customers" value="624" change="+12.4%" detail="vs last month" onOpen={() => navigate("customers")} />
          <MetricCard title="Users" value={users.length + 446} change="+9.8%" detail="registered accounts" onOpen={() => navigate("users")} />
          <MetricCard title="Shops" value={verified.length + 70} change="+16.3%" detail="active stores" onOpen={() => navigate("shops")} />
        </div>

        <div className="admin-dashboard-grid">
          <section className="admin-chart-panel admin-chart-large">
            <div className="admin-panel-heading">
              <div><p>Revenue</p><h2>Platform growth</h2></div>
              <button type="button" onClick={() => navigate("revenue")}>Open revenue page →</button>
            </div>
            <div className="chart-summary"><strong>₹18,42,000</strong><span>+18.2% this month</span></div>
            <MiniLineChart values={monthlyRevenue} label="Monthly platform revenue" />
          </section>

          <section className="admin-chart-panel">
            <div className="admin-panel-heading"><div><p>Customers</p><h2>Customer growth</h2></div></div>
            <MiniLineChart values={customerGrowth} color="#7c5ce7" label="Customer growth" />
            <button className="admin-panel-link" type="button" onClick={() => navigate("customers")}>View customer page →</button>
          </section>
        </div>

        <div className="admin-dashboard-grid admin-dashboard-grid-bottom">
          <section className="admin-chart-panel">
            <div className="admin-panel-heading"><div><p>Users</p><h2>Registered users</h2></div></div>
            <MiniLineChart values={userGrowth} color="#16855b" label="Registered user growth" />
            <button className="admin-panel-link" type="button" onClick={() => navigate("users")}>View user page →</button>
          </section>
          <section className="admin-chart-panel">
            <div className="admin-panel-heading"><div><p>Shops</p><h2>Active retailers</h2></div></div>
            <MiniLineChart values={shopGrowth} color="#d59432" label="Active shop growth" />
            <button className="admin-panel-link" type="button" onClick={() => navigate("shops")}>View shops page →</button>
          </section>
        </div>

        <section className="admin-panel">
          <div className="admin-panel-heading">
            <div><p>Retailer verification</p><h2>Pending applications</h2></div>
            <button type="button" onClick={() => navigate("verification")}>View all verification →</button>
          </div>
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
          ) : <p className="admin-empty">No retailers are waiting for verification.</p>}
        </section>
          </>
        )}
      </section>
    </main>
  );
}
