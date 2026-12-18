export const retailerData = {
  revenue: [220, 248, 236, 295, 318, 342, 365, 388, 412, 438, 465, 492],
  products: [
    { id: "P-1001", name: "Sora Lounge Chair", category: "Furniture", stock: 8, reorder: 12, price: "₹18,499", status: "Low stock" },
    { id: "P-1002", name: "Nova 5G Smartphone", category: "Electronics", stock: 14, reorder: 8, price: "₹24,999", status: "In stock" },
    { id: "P-1003", name: "Dune Table Lamp", category: "Lighting", stock: 5, reorder: 10, price: "₹3,299", status: "Low stock" },
    { id: "P-1004", name: "Oak Study Desk", category: "Furniture", stock: 3, reorder: 6, price: "₹12,499", status: "Low stock" },
    { id: "P-1005", name: "Fresh Harvest Basket", category: "Groceries", stock: 21, reorder: 15, price: "₹749", status: "In stock" },
  ],
  customers: [
    { id: "C-201", name: "Aarav Sharma", orders: 12, spent: "₹84,320", lastVisit: "Today", segment: "VIP" },
    { id: "C-202", name: "Meera Nair", orders: 8, spent: "₹52,140", lastVisit: "Yesterday", segment: "Returning" },
    { id: "C-203", name: "Rohan Verma", orders: 5, spent: "₹31,680", lastVisit: "Dec 16", segment: "New" },
  ],
  transactions: [
    { id: "POS-8841", date: "2026-12-18", time: "10:42 AM", customer: "Aarav Sharma", items: 3, amount: "₹18,499", payment: "UPI", status: "Completed" },
    { id: "POS-8840", date: "2026-12-18", time: "10:18 AM", customer: "Meera Nair", items: 2, amount: "₹6,598", payment: "Card", status: "Completed" },
    { id: "POS-8839", date: "2026-12-17", time: "6:56 PM", customer: "Rohan Verma", items: 1, amount: "₹24,999", payment: "Cash", status: "Refunded" },
  ],
  inventory: [
    { id: "ST-301", date: "2026-12-18", product: "Sora Lounge Chair", type: "Adjustment", quantity: -2, reason: "Damaged" },
    { id: "ST-302", date: "2026-12-18", product: "Nova 5G Smartphone", type: "Received", quantity: 12, reason: "Purchase" },
    { id: "ST-303", date: "2026-12-17", product: "Dune Table Lamp", type: "Exchange", quantity: -1, reason: "Customer exchange" },
  ],
};
