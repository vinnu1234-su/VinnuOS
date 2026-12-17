export default function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand" href="#">
            <span className="brand-mark">V</span>
            <span>VinnuOS</span>
          </a>
          <p>One simple way to discover and shop with the stores around you.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <a href="#categories">Categories</a>
          <a href="#stores">Nearby stores</a>
          <a href="#offers">Offers</a>
        </div>
        <div>
          <h3>For business</h3>
          <a href="#">List your store</a>
          <a href="#">Merchant portal</a>
          <a href="#">Partner with us</a>
        </div>
        <div>
          <h3>VinnuOS</h3>
          <a href="#">About</a>
          <a href="#">Help center</a>
          <a href="#">Contact</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 VinnuOS</span>
        <div><a href="#">Privacy</a><a href="#">Terms</a></div>
      </div>
    </footer>
  );
}
