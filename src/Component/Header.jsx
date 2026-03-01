import logo from "../assets/icon/StudySyn.svg";
import menuIcon from "../assets/icon/StudySyn.svg";

function Header() {
  return (
    <div className="header ">
      <header className="Header_content">
        <a href="#logo" className="Logo">
          <img src={logo} alt="logo" className="Logo_image" />
          <span className="Logo_text">StudySyn</span>
        </a>

        <nav className="nav  font-family">
         

          <a href="#home" className="nav_link">Home</a>
         
          <a href="#Features" className="nav_link">Features</a>
          <a href="#pricing" className="nav_link">Pricing</a>
          <a href="#blog" className="nav_link">Blog</a>
          <a href="#about" className="nav_link">About</a>
       
        </nav>

        <div>
          <a href="#contact" className="contact_button">Contact Us</a>
        </div>

        <button className="menu-button">
          <img src={menuIcon} alt="menu" className="menu_icon" />
        </button>
      </header>
    </div>
  );
}

export default Header;