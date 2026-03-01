import newsImg from "../assets/icon/img.png";

function Newsletter() {
  return (
    <div className="newsletter-container">
      <div className="newsletter-content">
        <div className="news-left">
          <img src={newsImg} alt="newsletter" className="news-left-image" />
        </div>

        <div className="news-right">
          <h2>Get the latest updates</h2>

          <form className="news-form">
            <input className="news-input" placeholder="Email" />
            <button className="news-send-button">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Newsletter;