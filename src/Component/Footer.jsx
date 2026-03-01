import logo from "../assets/icon/StudySyn.svg";
import instagram from "../assets/icon/instagram.svg";
import twitter from "../assets/icon/twitter.svg";
import microsoft from "../assets/icon/Microsoft.svg";
import linkedin from "../assets/icon/linkedin-copy.svg";

function Footer() {
  return (
    <div className="footer-container">
      <footer className="footer">
        
        <div className="footer-top">
          <div className="comp-logo">
            <a href="#" className="logo-link">
              <img
                className="logo-svg"
                src={logo}
                alt="company-logo"
              />
              <span>StudySyn</span>
            </a>
          </div>

          <p className="footer-des">
            Seamless Learning For Brighter Futures.
          </p>

          <div className="socials">
            <a href="#" className="social-link">
              <img className="social-icon" src={instagram} alt="instagram" />
            </a>

            <a href="#" className="social-link">
              <img className="social-icon" src={twitter} alt="twitter" />
            </a>

            <a href="#" className="social-link">
              <img
                className="social-icon"
                src={microsoft}
                alt="microsoft"
                id="micro"
              />
            </a>

            <a href="#" className="social-link">
              <img className="social-icon" src={linkedin} alt="linkedin" />
            </a>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="footer-grid">
          
          <div className="footer-grid-column">
            <div className="footer-grid-head">Products</div>
            <ul className="footer-links-list">
              <li><a href="#" className="footer-link">Overview</a></li>
              <li><a href="#" className="footer-link">Solutions</a></li>
              <li><a href="#" className="footer-link">Pricing</a></li>
              <li><a href="#" className="footer-link">Customers</a></li>
            </ul>
          </div>

          <div className="footer-grid-column">
            <div className="footer-grid-head">Company</div>
            <ul className="footer-links-list">
              <li><a href="#" className="footer-link">About</a></li>
              <li><a href="#" className="footer-link">Investor Relations</a></li>
              <li><a href="#" className="footer-link">Jobs</a></li>
              <li><a href="#" className="footer-link">Press</a></li>
              <li><a href="#" className="footer-link">Blog</a></li>
            </ul>
          </div>

          <div className="footer-grid-column">
            <div className="footer-grid-head">Support</div>
            <ul className="footer-links-list">
              <li><a href="#" className="footer-link">Contact</a></li>
              <li><a href="#" className="footer-link">Documentation</a></li>
              <li><a href="#" className="footer-link">Chat</a></li>
              <li><a href="#" className="footer-link">FAQ</a></li>
            </ul>
          </div>

          <div className="footer-grid-column">
            <div className="footer-grid-head">Legal</div>
            <ul className="footer-links-list">
              <li><a href="#" className="footer-link">Terms Of Service</a></li>
              <li><a href="#" className="footer-link">Privacy Policy</a></li>
              <li><a href="#" className="footer-link">Cookie Settings</a></li>
            </ul>
          </div>

        </div>
      </footer>

      <div className="footer-copy-right">
        © 2005 - Present StudySyn. All rights reserved
      </div>
    </div>
  );
}

export default Footer;