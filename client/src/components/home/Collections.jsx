
import "./Collections.css";

const collections = [
  {
    id: 1,
    name: "Kawaii World",
    description: "Adorable characters and cute little moments.",
    emoji: "🐻",
    color: "#f8e2e3",
  },
  {
    id: 2,
    name: "Cozy Living",
    description: "Peaceful homes, cafes and cozy days.",
    emoji: "☕",
    color: "#f2e5d5",
  },
  {
    id: 3,
    name: "Fantasy Dreams",
    description: "Magical creatures and enchanted places.",
    emoji: "🦄",
    color: "#e9e1f5",
  },
  {
    id: 4,
    name: "Botanical Garden",
    description: "Flowers, plants and beautiful nature.",
    emoji: "🌷",
    color: "#e5efdf",
  },
  {
    id: 5,
    name: "Seasonal Magic",
    description: "Celebrate every season through colouring.",
    emoji: "🍂",
    color: "#f5e8d6",
  },
];

function Collections() {
  return (
    <section className="collections" id="collections">
      <div className="section-heading">
        <span>✿ FIND YOUR FAVOURITE WORLD ✿</span>
        <h2>Explore Our Collections</h2>
        <p>Every collection has a little magic of its own.</p>
      </div>

      <div className="collections-grid">
        {collections.map((collection) => (
          <article
            className="collection-card"
            key={collection.id}
            style={{ backgroundColor: collection.color }}
          >
            <span className="collection-emoji">
              {collection.emoji}
            </span>

            <h3>{collection.name}</h3>

            <p>{collection.description}</p>

            <a href="#shop">Explore Collection →</a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Collections;
