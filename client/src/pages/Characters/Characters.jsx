
import Navbar from "../../components/navigation/navbar";
import Footer from "../../components/common/Footer";

const characters = [
  { id: 1, name: "Mia", role: "The Flower Lover", description: "Loves flowers, gardens and everything beautiful." },
  { id: 2, name: "Oliver", role: "The Bookworm", description: "Finds adventure in every book he reads." },
  { id: 3, name: "Bella", role: "The Little Baker", description: "Creates delicious treats for everyone." },
  { id: 4, name: "Theo", role: "The Explorer", description: "Always searching for new places to discover." },
  { id: 5, name: "Lily", role: "The Artist", description: "Sees creativity and colour everywhere." },
  { id: 6, name: "Arthur", role: "The Storyteller", description: "Has a wonderful story for every occasion." },
  { id: 7, name: "Finn", role: "The Playful Adventurer", description: "Turns every ordinary day into an adventure." },
  { id: 8, name: "Daisy", role: "The Rainy-Day Lover", description: "Enjoys rainy afternoons and cosy moments." },
  { id: 9, name: "Benny", role: "The Foodie", description: "Loves discovering and sharing tasty food." },
  { id: 10, name: "Rosie", role: "The Nature Lover", description: "Feels happiest surrounded by nature." },
  { id: 11, name: "Noah", role: "The Photographer", description: "Captures beautiful memories and moments." },
  { id: 12, name: "Poppy", role: "The Dreamer", description: "Always imagining wonderful new possibilities." },
];

function Characters() {
  return (
    <div className="app">
      <Navbar />

      <main className="characters-page">
        <section className="characters-page-hero">
          <span>✿ MEET THE RESIDENTS ✿</span>
          <h1>Our Little Friends</h1>
          <p>
            Twelve unique personalities, twelve little
            stories and one wonderful Village.
          </p>
        </section>

        <section className="characters-page-grid">
          {characters.map((character) => (
            <article className="character-card" key={character.id}>
              <div className="character-art">
                <span>Artwork Coming Soon</span>
              </div>

              <div className="character-info">
                <h2>{character.name}</h2>
                <h3>{character.role}</h3>
                <p>{character.description}</p>
              </div>
            </article>
          ))}
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Characters;
