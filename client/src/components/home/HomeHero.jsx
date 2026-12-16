import "./HomeHero.css";
import logo from "../../assets/images/meyraz-logo.png";

function HomeHero(){
    return(
        <section className="hero" id="home">
            <div className="hero-content">
                <span className="hero-subtitle">✿ YOUR LITTLE WORLD OF IMAGINATION ✿</span>
                <h1>
                    A little World of Colouring and Creativity for Kids and Adults
                    <br/>
                    Full of <span>Colour and Magic</span>
                </h1>
                <p>
                    Welcome to Meyraz, a cozy magical world where
                    colouring, creativity, adorable characters and
                    beautiful stories come together.   
                </p>
                <div className="hero-buttons">
                    <a href="#shop" className="hero-primary">
                        Explore Books
                    </a>

                    <a href="#village" className="hero-secondary">
                        Discover Our Village
                    </a>
                </div>
            </div>

            <div className="hero-art">
                <img
                    src={logo}
                    alt="Meyraz Colouring World Logo"
                    className="hero-logo"
                />
            </div>



             
        

                <p>A magical adventure awaits!</p>

    </section>
  );
}
            
export default HomeHero;