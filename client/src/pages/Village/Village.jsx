
import Navbar from "../../components/navigation/navbar";
import Footer from "../../components/common/Footer";

function Village() {
  return (
    <div className="app">
      <Navbar />

      <main className="village-page">
        <section className="village-page-hero">
          <span>✿ MEYRAZ PRESENTS ✿</span>

          <h1>THE VILLAGE</h1>

          <p>
            A magical little world filled with charming
            homes, wonderful characters, hidden places
            and countless stories waiting to unfold.
          </p>

          <div className="village-page-art">
            <span>Village Artwork Coming Soon</span>
          </div>
        </section>

        <section className="village-page-content">
          <h2>Discover a World of Stories</h2>

          <p>
            Explore ten unique districts, meet twelve
            lovely residents and discover the little
            details that make our Village special.
          </p>

          <h2>Your Adventure Awaits</h2>

          <p>
            Our interactive Village experience is
            currently being developed. Come back soon
            to explore this magical world!
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Village;
