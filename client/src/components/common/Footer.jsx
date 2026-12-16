
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <h2>MEYRAZ</h2>
          <span>COLOURING WORLD</span>

          <p>
            A little world of colour, creativity,
            imagination and magic.
          </p>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#shop">Bookshop</a>
          <a href="#village">Our Village</a>
          <a href="#characters">Characters</a>
        </div>

        <div className="footer-links">
          <h3>Create</h3>
          <a href="#studio">Creative Studio</a>
          <a href="#freebies">Freebies</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Connect</h3>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="https://youtube.com/" target="_blank" rel="noreferrer">
            YouTube
          </a>
          <a href="mailto:hello@meyraz.com">
            Contact Us
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 MEYRAZ COLOURING WORLD. ALL RIGHTS RESERVED.
        </p>
        <p>Made with love and creativity ♡</p>
      </div>

    </footer>
  );
}

export default Footer;
