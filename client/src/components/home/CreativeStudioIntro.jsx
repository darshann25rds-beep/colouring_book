
import "./CreativeStudioIntro.css";

function CreativeStudioIntro() {
  return (
    <section className="creative-studio-intro" id="studio">

      <div className="studio-content">
        <span className="studio-label">
          ✿ CREATE SOMETHING BEAUTIFUL ✿
        </span>

        <h2>
          Your Very Own
          <br />
          <span>Creative Little Studio</span>
        </h2>

        <p>
          Bring your imagination to life in the MEYRAZ
          Creative Studio. Explore beautiful illustrations,
          experiment with colours and create artwork
          that is uniquely yours.
        </p>

        <div className="studio-features">
          <div>
            <span>✿</span>
            <h3>Digital Colouring</h3>
            <p>Colour lovely illustrations your way.</p>
          </div>

          <div>
            <span>♡</span>
            <h3>Sticker Garden</h3>
            <p>Decorate your own little creations.</p>
          </div>

          <div>
            <span>✧</span>
            <h3>Save Your Art</h3>
            <p>Keep your favourite creations safe.</p>
          </div>
        </div>

        <a href="#studio" className="studio-button">
          Explore Creative Studio
        </a>
      </div>

    </section>
  );
}

export default CreativeStudioIntro;
