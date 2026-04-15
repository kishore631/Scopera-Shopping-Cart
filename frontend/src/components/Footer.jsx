import "../styles/footer.css";

function Footer() {

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="footer">

      {/* TOP BUTTON */}
      <div className="footer-top" onClick={scrollTop}>
        ↑ Return to Surface
      </div>

      {/* MAIN GRID */}
      <div className="footer-grid">

        <div>
          <h3>Discover Scopera</h3>
          <p>Our Story</p>
          <p>Innovation Labs</p>
          <p>Careers</p>
          <p>Press Hub</p>
        </div>

        <div>
          <h3>Community</h3>
          <p>Instagram</p>
          <p>LinkedIn</p>
          <p>Twitter</p>
          <p>Discord</p>
        </div>

        <div>
          <h3>Grow With Us</h3>
          <p>Sell Products</p>
          <p>Partner Program</p>
          <p>Advertise</p>
          <p>Creator Network</p>
        </div>

        <div>
          <h3>Customer Zone</h3>
          <p>My Account</p>
          <p>Orders & Tracking</p>
          <p>Refund Policy</p>
          <p>Help Center</p>
        </div>

      </div>

      {/* BRAND AREA */}
      <div className="footer-brand">
        <h2 className="brand">SCOPERA</h2>

        <div className="region">
          <select>
            <option>🌐 Global</option>
            <option>🇮🇳 India</option>
            <option>🇺🇸 USA</option>
            <option>🇬🇧 UK</option>
          </select>

          <select>
            <option>English</option>
            <option>हिंदी</option>
            <option>తెలుగు</option>
          </select>
        </div>
      </div>

      {/* SERVICES */}
      <div className="footer-services">

        <div>
          <strong>Scopera Cloud</strong>
          <p>Hosting & Storage</p>
        </div>

        <div>
          <strong>Scopera Music</strong>
          <p>Stream 90M+ songs</p>
        </div>

        <div>
          <strong>Scopera Studio</strong>
          <p>Creator tools</p>
        </div>

        <div>
          <strong>Scopera AI</strong>
          <p>Smart shopping assistant</p>
        </div>

      </div>

      {/* LEGAL */}
      <div className="footer-bottom">
        <span>Terms</span>
        <span>Privacy</span>
        <span>Cookies</span>
        <span>Security</span>

        <p>© 2026 Scopera - The Art Of Selection</p>
      </div>

    </footer>
  );
}

export default Footer;
