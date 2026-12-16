
import "./FreebiesPreview.css";

const freebies = [
  {
    id: 1,
    title: "Free Colouring Pages",
    description: "Download beautiful illustrations and colour them at home.",
    symbol: "✿",
  },
  {
    id: 2,
    title: "Fun Activity Sheets",
    description: "Enjoy creative activities, little challenges and worksheets.",
    symbol: "✧",
  },
  {
    id: 3,
    title: "Puzzles & Games",
    description: "Explore fun puzzles designed for curious creative minds.",
    symbol: "♡",
  },
];

function FreebiesPreview() {
  return (
    <section className="freebies-preview" id="freebies">

      <div className="section-heading">
        <span>✿ A LITTLE GIFT FROM MEYRAZ ✿</span>
        <h2>Freebies & Little Activities</h2>
        <p>
          A collection of free creative surprises
          waiting for you to explore.
        </p>
      </div>

      <div className="freebies-grid">
        {freebies.map((item) => (
          <article className="freebie-card" key={item.id}>
            <div className="freebie-symbol">
              {item.symbol}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

            <a href="#freebies">
              Explore More →
            </a>
          </article>
        ))}
      </div>

    </section>
  );
}

export default FreebiesPreview;
