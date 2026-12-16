
import BookCard from "./BookCard";
import "./BookGrid.css";

const books = [
  {
    id: 1,
    title: "Cute Little World",
    category: "Kawaii",
    description: "Adorable characters and tiny magical worlds.",
    price: "See price on Amazon",
    image: "https://placehold.co/400x500/f7e4df/514642?text=Cute+Little+World",
    amazonUrl: "https://www.amazon.in/",
  },
  {
    id: 2,
    title: "Cozy Days",
    category: "Cozy",
    description: "Relaxing everyday scenes and cosy corners.",
    price: "See price on Amazon",
    image: "https://placehold.co/400x500/e8eadc/514642?text=Cozy+Days",
    amazonUrl: "https://www.amazon.in/",
  },
  {
    id: 3,
    title: "Fantasy Dreams",
    category: "Fantasy",
    description: "Explore enchanting places and magical creatures.",
    price: "See price on Amazon",
    image: "https://placehold.co/400x500/e8e1f2/514642?text=Fantasy+Dreams",
    amazonUrl: "https://www.amazon.in/",
  },
  {
    id: 4,
    title: "Botanical Beauty",
    category: "Botanical",
    description: "Flowers, plants and beautiful nature illustrations.",
    price: "See price on Amazon",
    image: "https://placehold.co/400x500/e2eddf/514642?text=Botanical+Beauty",
    amazonUrl: "https://www.amazon.in/",
  },
  {
    id: 5,
    title: "Winter Wonderland",
    category: "Seasonal",
    description: "Beautiful winter scenes and festive illustrations.",
    price: "See price on Amazon",
    image: "https://placehold.co/400x500/e2edf3/514642?text=Winter+Wonderland",
    amazonUrl: "https://www.amazon.in/",
  },
  {
    id: 6,
    title: "Kawaii Friends",
    category: "Kawaii",
    description: "A collection of cute and cheerful little friends.",
    price: "See price on Amazon",
    image: "https://placehold.co/400x500/f5e4eb/514642?text=Kawaii+Friends",
    amazonUrl: "https://www.amazon.in/",
  },
];

function BookGrid({ category, search }) {
  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      category === "All Books" || book.category === category;

    const searchTerm = (search || "").toLowerCase();

    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm) ||
      book.description.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  return (
    <section className="book-grid-section">
      <div className="book-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
            />
          ))
        ) : (
          <p className="no-books">
            No books found. Try another search.
          </p>
        )}
      </div>
    </section>
  );
}

export default BookGrid;
