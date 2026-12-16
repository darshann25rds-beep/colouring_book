
import "./VillageIntro.css";

function VillageIntro() {
  return (
    <section className="village-intro" id="village">
      <div className="village-content">

        <span className="village-label">
          A MAGICAL WORLD BY MEYRAZ
        </span>

        <h2>
          MEYRAZ presents:
          <br />
          <span>THE VILLAGE</span>
        </h2>

        <h3>A LITTLE WORLD OF COLOUR & WONDER</h3>

        <p>
          Welcome to a living, magical storybook village
          where every character has a home, every place
          has a story, and every day brings a new adventure.
        </p>

        <p>
          Meet wonderful residents, discover hidden places,
          celebrate magical seasons and become part of
          a world filled with imagination.
        </p>

        <a href="#about-village" className="village-button">
          Discover Our Village
        </a>

      </div>
    </section>
  );
}

export default VillageIntro;
