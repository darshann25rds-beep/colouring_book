
import Navbar from "../../components/navigation/navbar";
import Footer from "../../components/common/Footer";

function Community() {
  return (
    <div className="app">
      <Navbar />

      <main className="community-page">
        <section className="community-hero">
          <span>✿ THE MEYRAZ COMMUNITY ✿</span>
          <h1>A World of Shared Creativity</h1>
          <p>
            Discover beautiful artwork, celebrate
            creativity and get inspired by others.
          </p>
        </section>

        <section className="community-content">
          <h2>Community Gallery</h2>
          <p>
            Artwork from our creative community
            will appear here.
          </p>

          <div className="community-placeholder">
            <span>🖼️</span>
            <h3>Your artwork could be here!</h3>
            <p>Start creating and share your masterpieces with the world.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Community;
