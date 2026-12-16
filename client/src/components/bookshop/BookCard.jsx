
import "./BookCard.css";

function BookCard({ book }) {
  if (!book) {
    return null;
  }

  return (
    <article className="book-card">
      <div className="book-image">
        <img src={book.image} alt={book.title} />
      </div>

      <div className="book-info">
        <span className="book-category">
          {book.category}
        </span>

        <h3>{book.title}</h3>

        <p>{book.description}</p>

        <div className="book-bottom">
          <strong>{book.price}</strong>

          <a
            href={book.amazonUrl}
            target="_blank"
            rel="noreferrer"
          >
            View on Amazon ↗
          </a>
        </div>
      </div>
    </article>
  );
}

export default BookCard;
