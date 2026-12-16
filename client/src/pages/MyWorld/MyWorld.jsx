
import Navbar from "../../components/navigation/navbar";
import Footer from "../../components/common/Footer";

function MyWorld() {
  return (
    <div className="app">
      <Navbar />

      <main className="my-world-page">
        <section className="my-world-hero">
          <span>✿ YOUR PERSONAL SPACE ✿</span>
          <h1>Welcome to My World</h1>
          <p>
            Your personal creative space to save,
            collect and revisit your MEYRAZ adventures.
          </p>
        </section>

        <section className="my-world-features">
          <article>
            <div>👤</div>
            <h2>My Profile</h2>
            <p>Your personal account and profile information.</p>
          </article>

          <article>
            <div>💗</div>
            <h2>My Favourites</h2>
            <p>Keep your favourite colouring books in one place.</p>
          </article>

          <article>
            <div>🎨</div>
            <h2>My Creations</h2>
            <p>Revisit your saved colouring artwork.</p>
          </article>

          <article>
            <div>🏆</div>
            <h2>My Achievements</h2>
            <p>Collect achievements as you explore MEYRAZ.</p>
          </article>

          <article>
            <div>🌳</div>
            <h2>Village Progress</h2>
            <p>Keep track of your Village adventures.</p>
          </article>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default MyWorld;
