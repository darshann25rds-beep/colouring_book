
import "./FeaturedBooks.css";

const featuredBooks = [
  {
    id: 1,
    title: "The Cozy Little World",
    category: "Cozy Collection",
    description: "A peaceful collection of adorable cozy illustrations.",
    cover: "🌷",
  },
  {
    id: 2,
    title: "Kawaii Dreams",
    category: "Kawaii Collection",
    description: "Cute characters and lovely little colouring moments.",
    cover: "🐻",
  },
  {
    id: 3,
    title: "Magical Adventures",
    category: "Fantasy Collection",
    description: "Explore a magical world filled with imagination.",
    cover: "🦄",
  },
];

function FeaturedBooks() {
  return (
    <section className="featured-books" id="shop">
      <div className="section-heading">
        <span>✿ MADE FOR CREATIVE HEARTS ✿</span>
        <h2>Our Featured Colouring Books</h2>
        <p>
          Discover lovely books made to bring your imagination to life.
        </p>
      </div>

      <div className="books-grid">
        {featuredBooks.map((book) => (
          <article className="book-card" key={book.id}>
            <div className="book-cover">
              <span>{book.cover}</span>
              <small>MEYRAZ</small>
              <h3>{book.title}</h3>
            </div>

            <div className="book-info">
              <span className="book-category">
                {book.category}
              </span>

              <h3>{book.title}</h3>

              <p>{book.description}</p>

              <button className="book-button">
                View Book
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default FeaturedBooks;
