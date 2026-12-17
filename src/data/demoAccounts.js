export const demoAccounts = [
  {
    id: "admin-1",
    role: "platform_admin",
    name: "VinnuOS Platform Admin",
    email: "admin@vinnuos.demo",
    password: "Admin@123",
    status: "active",
  },
  {
    id: "user-1",
    role: "user",
    name: "Aarav Sharma",
    email: "aarav@vinnuos.demo",
    password: "User@123",
    status: "active",
  },
  {
    id: "user-2",
    role: "user",
    name: "Meera Nair",
    email: "meera@vinnuos.demo",
    password: "User@123",
    status: "active",
  },
  {
    id: "retailer-1",
    role: "retailer",
    name: "Arbor & Oak",
    email: "arbor@vinnuos.demo",
    password: "Retail@123",
    status: "verified",
  },
  {
    id: "retailer-2",
    role: "retailer",
    name: "FreshBasket Market",
    email: "freshbasket@vinnuos.demo",
    password: "Retail@123",
    status: "verified",
  },
  {
    id: "retailer-3",
    role: "retailer",
    name: "Metro Electronics",
    email: "metro@vinnuos.demo",
    password: "Retail@123",
    status: "pending",
  },
  {
    id: "retailer-4",
    role: "retailer",
    name: "Urban Living Furniture",
    email: "urbanliving@vinnuos.demo",
    password: "Retail@123",
    status: "pending",
  },
  {
    id: "retailer-5",
    role: "retailer",
    name: "Daily Needs Pharmacy",
    email: "dailyneeds@vinnuos.demo",
    password: "Retail@123",
    status: "pending",
  },
];

export function seedDemoAccounts() {
  if (!localStorage.getItem("vinnuos-demo-accounts")) {
    localStorage.setItem("vinnuos-demo-accounts", JSON.stringify(demoAccounts));
  }
  return JSON.parse(localStorage.getItem("vinnuos-demo-accounts"));
}
