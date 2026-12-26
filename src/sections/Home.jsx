
import "./Home.css";

function Home() {
  return (
    <section className="home-section" id="home">
      <div className="home-background">
        <img
          src="/images/mountains1.png"
          alt="Aarya sitting on a rocky mountain during a trip"
          className="home-landscape"
        />

        <div className="home-overlay"></div>

        <div className="home-content">
          <h1 className="hero-reveal hero-heading">
            Hey, I'm Aarya.
            <br />
            <span>Glad you found your way here.</span>
          </h1>

          <p className="home-description hero-reveal hero-description">
            Curious mind. Problem solver. Learning, experimenting,
            building and exploring ideas.
          </p>
        </div>

        <div className="home-caption hero-reveal hero-caption">
          <span>Somewhere in the mountains</span>
        </div>
      </div>
    </section>
  );
}

export default Home;
