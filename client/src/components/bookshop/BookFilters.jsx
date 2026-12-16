
import "./BookFilters.css";

const categories = [
  "All Books",
  "Kawaii",
  "Cozy",
  "Fantasy",
  "Botanical",
  "Seasonal",
];

function BookFilters({ category, setCategory, search, setSearch }) {
  return (
    <section className="book-filters">
      <input
        type="text"
        placeholder="Search colouring books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="book-category-list">
        {categories.map((item) => (
          <button
            key={item}
            className={category === item ? "active" : ""}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </section>
  );
}

export default BookFilters;
