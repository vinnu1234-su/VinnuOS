import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Offers from "./sections/Offers";
import Products from "./sections/Products";
import Stores from "./sections/Stores";
import Categories from "./sections/Categories";
import ProductDetails from "./pages/ProductDetails";
import Auth from "./pages/Auth";
import RetailerOnboarding from "./pages/RetailerOnboarding";
import SearchResults from "./pages/SearchResults";
import PlatformAdmin from "./admin/pages/PlatformAdmin";
import Profile from "./pages/Profile";
import RetailerDashboard from "./pages/RetailerDashboard";
import RetailerPending from "./pages/RetailerPending";
import { seedDemoAccounts } from "./data/demoAccounts";
import { categories, offers, products, stores } from "./data/homeData";

export default function App() {
  seedDemoAccounts();
  const [route, setRoute] = useState(window.location.hash.slice(1) || "home");
  const [isLoggedIn, setIsLoggedIn] = useState(
    sessionStorage.getItem("vinnuos-demo-login") === "true",
  );

  useEffect(() => {
    const handleHash = () => setRoute(window.location.hash.slice(1) || "home");
    const handleAuthChange = () =>
      setIsLoggedIn(sessionStorage.getItem("vinnuos-demo-login") === "true");
    window.addEventListener("hashchange", handleHash);
    window.addEventListener("vinnuos-auth-change", handleAuthChange);
    return () => {
      window.removeEventListener("hashchange", handleHash);
      window.removeEventListener("vinnuos-auth-change", handleAuthChange);
    };
  }, []);

  useEffect(() => {
    if (route.startsWith("category/")) {
      window.setTimeout(() => {
        const id = route.split("/")[1];
        document.getElementById(`category-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }
  }, [route]);

  function goHome() {
    window.location.hash = "home";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openCategory(id) {
    window.location.hash = `category/${id}`;
  }

  function openProduct(product) {
    const encoded = encodeURIComponent(JSON.stringify(product));
    window.location.hash = `product/${encoded}`;
  }

  function handleAuthAction() {
    if (isLoggedIn) {
      setIsLoggedIn(false);
      sessionStorage.removeItem("vinnuos-demo-login");
      return;
    }
    window.location.hash = "auth/login";
  }

  function handleSignup() {
    window.location.hash = "auth/signup";
  }

  function handleWishlist() {
    if (!isLoggedIn) {
      window.location.hash = "auth/login";
      return;
    }
    window.location.hash = "wishlist";
  }

  function handleSearch(query) {
    window.location.hash = `search/${encodeURIComponent(query)}`;
  }

  function completeAuth() {
    setIsLoggedIn(true);
    sessionStorage.setItem("vinnuos-demo-login", "true");
    goHome();
  }

  function logout() {
    setIsLoggedIn(false);
    sessionStorage.removeItem("vinnuos-demo-login");
    localStorage.removeItem("vinnuos-active-account");
    window.dispatchEvent(new Event("vinnuos-auth-change"));
    goHome();
  }

  if (route === "profile") {
    let account = null;
    try { account = JSON.parse(localStorage.getItem("vinnuos-active-account")); } catch {}
    return (
      <Profile
        account={account}
        onHome={goHome}
        onLogout={logout}
      />
    );
  }

  if (route.startsWith("auth/")) {
    const mode = route === "auth/signup" ? "signup" : "login";
    return (
      <Auth
        mode={mode}
        onModeChange={(next) => (window.location.hash = `auth/${next}`)}
        onSuccess={completeAuth}
        onOnboarding={() => (window.location.hash = "retailer/onboarding")}
      />
    );
  }

  if (route === "retailer/onboarding") {
    return <RetailerOnboarding onComplete={goHome} />;
  }

  if (route === "admin" || route.startsWith("admin/")) {
    const adminPage = route.startsWith("admin/") ? route.split("/")[1] : "overview";
    const selectedId = route.startsWith("admin/") ? route.split("/")[2] : undefined;
    return (
      <PlatformAdmin
        key={adminPage}
        onHome={goHome}
        onLogout={logout}
        onNavigate={(page, id) => (window.location.hash = page === "overview" ? "admin" : id ? `admin/${page}/${id}` : `admin/${page}`)}
        initialPage={adminPage}
        selectedId={selectedId}
      />
    );
  }

  if (route === "retailer/dashboard") {
    let account = null;
    try { account = JSON.parse(localStorage.getItem("vinnuos-active-account")); } catch {}
    return <RetailerDashboard account={account} onHome={goHome} onLogout={logout} />;
  }

  if (route === "retailer/pending") {
    let account = null;
    try { account = JSON.parse(localStorage.getItem("vinnuos-active-account")); } catch {}
    return <RetailerPending account={account} onHome={goHome} onLogout={logout} />;
  }

  if (route.startsWith("search/")) {
    let query = "";
    try { query = decodeURIComponent(route.slice("search/".length)); } catch {}
    return (
      <div className="site">
        <Navbar onHome={goHome} onCategoryOpen={openCategory} isLoggedIn={isLoggedIn} onAuthAction={handleAuthAction} onSignup={handleSignup} onSearch={handleSearch} onWishlist={handleWishlist} />
        <SearchResults query={query} products={products} stores={stores} onProductOpen={openProduct} onStoreOpen={() => document.getElementById("stores")?.scrollIntoView()} />
        <Footer />
      </div>
    );
  }

  if (route === "wishlist") {
    return (
      <div className="site">
        <Navbar onHome={goHome} onCategoryOpen={openCategory} isLoggedIn={isLoggedIn} onAuthAction={handleAuthAction} onSignup={handleSignup} onSearch={handleSearch} onWishlist={handleWishlist} />
        <main className="wishlist-page"><p className="section-kicker">Saved items</p><h1>Your wishlist</h1><p>Saved products and stores can be shown here once account storage is connected.</p></main>
        <Footer />
      </div>
    );
  }

  if (route.startsWith("product/")) {
    let product;
    try {
      product = JSON.parse(decodeURIComponent(route.slice("product/".length)));
    } catch {
      product = products[0];
    }
    return (
      <div className="site">
        <Navbar
          onHome={goHome}
          onCategoryOpen={openCategory}
          isLoggedIn={isLoggedIn}
          onAuthAction={handleAuthAction}
          onSignup={handleSignup}
          onSearch={handleSearch}
          onWishlist={handleWishlist}
        />
        <ProductDetails product={product} onBack={goHome} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="site" id="discover">
      <Navbar
        onHome={goHome}
        onCategoryOpen={openCategory}
        isLoggedIn={isLoggedIn}
        onAuthAction={handleAuthAction}
        onSignup={handleSignup}
        onSearch={handleSearch}
        onWishlist={handleWishlist}
      />
      <main>
        <Offers offers={offers} onCategoryOpen={openCategory} />
        <Products
          products={products}
          onProductOpen={openProduct}
          onCategoryOpen={openCategory}
        />
        <Stores stores={stores} onCategoryOpen={openCategory} />
        <Categories
          categories={categories}
          onCategoryOpen={openCategory}
          onProductOpen={openProduct}
        />
      </main>
      <Footer />
    </div>
  );
}
