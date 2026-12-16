
import "./CharactersPreview.css";

const characters = [
  { id: 1, name: "Mia", role: "The Flower Lover" },
  { id: 2, name: "Oliver", role: "The Bookworm" },
  { id: 3, name: "Bella", role: "The Little Baker" },
  { id: 4, name: "Theo", role: "The Explorer" },
  { id: 5, name: "Lily", role: "The Artist" },
  { id: 6, name: "Arthur", role: "The Storyteller" },
  { id: 7, name: "Finn", role: "The Playful Adventurer" },
  { id: 8, name: "Daisy", role: "The Rainy-Day Lover" },
  { id: 9, name: "Benny", role: "The Foodie" },
  { id: 10, name: "Rosie", role: "The Nature Lover" },
  { id: 11, name: "Noah", role: "The Photographer" },
  { id: 12, name: "Poppy", role: "The Dreamer" },
];

function CharactersPreview() {
  return (
    <section className="characters-preview" id="characters">

      <div className="section-heading">
        <span>✿ MEET OUR VILLAGE RESIDENTS ✿</span>
        <h2>Meet the Little Friends</h2>
        <p>
          Every resident has a personality, a home
          and a little story to share.
        </p>
      </div>

      <div className="characters-grid">
        {characters.map((character) => (
          <article className="character-card" key={character.id}>

            <div className="character-art">
              <span>Character Artwork</span>
            </div>

            <div className="character-info">
              <h3>{character.name}</h3>
              <p>{character.role}</p>
            </div>

          </article>
        ))}
      </div>

    </section>
  );
}

export default CharactersPreview;
