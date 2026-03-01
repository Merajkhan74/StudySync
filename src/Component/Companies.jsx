import google from "../assets/icon/Google.svg";
import microsoft from "../assets/icon/Microsoft.svg";
import linkedin from "../assets/icon/linkedin-copy.svg";
import vector from "../assets/icon/VectorEdu.svg";

function Companies() {
  const companies = [
    { img: google, name: "Google" },
    { img: microsoft, name: "Microsoft" },
    { img: linkedin, name: "LinkedIn" },
    { img: vector, name: "Vector" },
  ];

  return (
    <div className="company-content">
      <h2 className="head-text font-family3">Trusted by the best</h2>

      <div className="company-grid">
        {companies.map((company, index) => (
          <div className="Company-logo" key={index}>
            <img src={company.img} alt={company.name} className="svg-image" />
            <span className="company-text">{company.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Companies;