
import Navbar from "../../components/navigation/navbar";
import Footer from "../../components/common/Footer";

function CreativeStudio() {
  return (
    <div className="app">
      <Navbar />

      <main className="creative-studio-page">
        <section className="studio-page-hero">
          <span>✿ YOUR CREATIVE CORNER ✿</span>
          <h1>Welcome to the Creative Studio</h1>
          <p>
            Pick your colours, explore your imagination
            and turn blank pages into beautiful creations.
          </p>
        </section>

        <section className="studio-features">
          <article>
            <div>🎨</div>
            <h2>Digital Colouring</h2>
            <p>Colour beautiful illustrations using your favourite palette.</p>
          </article>

          <article>
            <div>🌷</div>
            <h2>Sticker Garden</h2>
            <p>Create your own scenes using adorable stickers and decorations.</p>
          </article>

          <article>
            <div>💖</div>
            <h2>My Artwork</h2>
            <p>Save, revisit and export your creative masterpieces.</p>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default CreativeStudio;
