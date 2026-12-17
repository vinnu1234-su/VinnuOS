import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon, HeartIcon, SearchIcon } from "./icons";
import { marketCategories, stores } from "../data/homeData";

export default function Navbar({
  onHome,
  onCategoryOpen,
  isLoggedIn = false,
  onAuthAction,
  onSignup,
  onSearch,
  onWishlist,
}) {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    function closeOnOutsideClick(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenMenu(null);
        setMobileNavOpen(false);
      }
    }
    function closeOnEscape(event) {
      if (event.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  function openCategoryFromMenu(category) {
    const id =
      /grocer|fruit|vegetable/i.test(category) ? "groceries"
        : /furniture|home décor|kitchen/i.test(category) ? "furniture"
          : /electronic|appliance/i.test(category) ? "electronics"
            : "groceries";
    setOpenMenu(null);
    onCategoryOpen(id);
  }

  return (
    <header className="navbar" ref={navRef}>
      <button
        className="brand"
        type="button"
        onClick={onHome}
        aria-label="VinnuOS home"
      >
        <span className="brand-mark">V</span>
        <span>VinnuOS</span>
      </button>

      <nav className={`nav-links${mobileNavOpen ? " open" : ""}`} aria-label="Primary navigation">
        <div
          className="nav-dropdown"
          onPointerEnter={() => setOpenMenu("categories")}
          onPointerLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
          }}
        >
          <button
            className={openMenu === "categories" ? "nav-menu-trigger active" : "nav-menu-trigger"}
            type="button"
            aria-expanded={openMenu === "categories"}
            onClick={() => setOpenMenu(openMenu === "categories" ? null : "categories")}
          >
            Categories <ChevronDownIcon />
          </button>
          {openMenu === "categories" && (
            <div className="mega-menu categories-menu">
              <div className="mega-menu-heading">
                <p>Shop by category</p>
                <span>{marketCategories.length} categories</span>
              </div>
              <div className="category-menu-grid">
                {marketCategories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    onClick={() => openCategoryFromMenu(category)}
                  >
                    <span>{category}</span>
                    <small>Explore</small>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <div
          className="nav-dropdown"
          onPointerEnter={() => setOpenMenu("stores")}
          onPointerLeave={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
          }}
        >
          <button
            className={openMenu === "stores" ? "nav-menu-trigger active" : "nav-menu-trigger"}
            type="button"
            aria-expanded={openMenu === "stores"}
            onClick={() => setOpenMenu(openMenu === "stores" ? null : "stores")}
          >
            Stores <ChevronDownIcon />
          </button>
          {openMenu === "stores" && (
            <div className="mega-menu stores-menu">
              <div className="mega-menu-heading">
                <p>Stores near you</p>
                <span>Bengaluru</span>
              </div>
              <div className="store-menu-grid">
                {stores.map((store) => (
                  <button
                    type="button"
                    key={store.id}
                    onClick={() => {
                      setOpenMenu(null);
                      document.getElementById("stores")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <img src={store.image} alt="" />
                    <span>
                      <strong>{store.name}</strong>
                      <small>{store.category} · {store.distance}</small>
                    </span>
                  </button>
                ))}
              </div>
              <button
                className="view-all-stores"
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  document.getElementById("stores")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                View all nearby stores →
              </button>
            </div>
          )}
        </div>
      </nav>

      <div className="nav-actions">
        <button
          className="mobile-menu-button"
          type="button"
          aria-expanded={mobileNavOpen}
          aria-label="Open navigation"
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <form className="nav-search" onSubmit={(event) => {
          event.preventDefault();
          const query = new FormData(event.currentTarget).get("q")?.toString().trim();
          if (query) onSearch(query);
        }}>
          <SearchIcon />
          <input name="q" type="search" placeholder="Search products or stores" aria-label="Search" />
          <button type="submit" aria-label="Submit search">Search</button>
        </form>

        <button className="nav-icon-button" type="button" aria-label="Wishlist" onClick={onWishlist}>
          <HeartIcon />
          <span className="nav-count">2</span>
        </button>

        {isLoggedIn ? (
          <button
            className="profile-button"
            type="button"
            onClick={() => (window.location.hash = "profile")}
          >
            <span className="profile-avatar">AM</span>
            <span className="profile-name">Aarav</span>
            <ChevronDownIcon />
          </button>
        ) : (
          <div className="auth-actions">
            <button className="login-link" type="button" onClick={onAuthAction}>
              Log in
            </button>
            <button className="signup-button" type="button" onClick={onSignup || onAuthAction}>
              Sign up
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
