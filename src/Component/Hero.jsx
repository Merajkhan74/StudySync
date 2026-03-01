import heroImage from "../assets/icon/usgs-hoS3dzgpHzw-unsplash.jpg";

function Hero() {
  return (
    <div className="container">
      <section className="main-section">
        <div className="left-content">
          <p className="section-label">Very Proud To Introduce</p>
          <h1 className="section-heading ">
            Seamless Learning for Brighter Futures
          </h1>
          <p className="section-description">
            Our innovative platform offers an effortless learning experience.
          </p>

          <div className="button-group">
            <a href="#" className="start-button">Start Now</a>
            <a href="#" className="tale-button">Take Tour</a>
          </div>
        </div>

        <div className="right-content">
          <div className="image-container">
            <img src={heroImage} alt="hero" className="image-section" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default Hero;