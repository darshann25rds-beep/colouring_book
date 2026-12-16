
import Navbar from "../../components/navigation/navbar";
import Footer from "../../components/common/Footer";

function Freebies() {
  return (
    <div className="app">
      <Navbar />

      <main className="freebies-page">
        <section className="freebies-hero">
          <span>✿ A LITTLE GIFT FROM MEYRAZ ✿</span>
          <h1>Freebies & Printables</h1>
          <p>
            Download, print and enjoy lovely creative
            activities made for everyone.
          </p>
        </section>

        <section className="freebies-grid">
          <article>
            <div>🖍️</div>
            <h2>Free Colouring Pages</h2>
            <p>Beautiful illustrations ready for your colours.</p>
          </article>

          <article>
            <div>🧩</div>
            <h2>Activity Sheets</h2>
            <p>Fun activities to keep curious minds busy.</p>
          </article>

          <article>
            <div>🌈</div>
            <h2>Puzzles & Games</h2>
            <p>Enjoy little challenges and playful puzzles.</p>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Freebies;
