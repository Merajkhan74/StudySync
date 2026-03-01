import icon1 from "../assets/icon/PersonalizedLearn.svg";
import icon2 from "../assets/icon/Affordability.svg";
import icon3 from "../assets/icon/IndustryPatner.svg";
import icon4 from "../assets/icon/InnovativeTech.svg";
import icon5 from "../assets/icon/Analytics.svg";
import icon6 from "../assets/icon/Analytics.svg";

function Features() {
  const features = [
    
  {
    cardClass: "bg-blue-500 text-white text-2xl",
    icon: icon1,
    title: "Personalized Learning",
    description:
      "Offer tailored learning experiences through AI and machine learning to cater to individual student needs.",
  },
  {
    icon: icon2,
    title: "Affordability",
    description:
      "Provide high-quality education at an affordable price point, making it accessible to a broader audience." },
   
  {
    icon: icon3,
    title: "Industry Partnerships",
    description: 
     "Collaborate with well-known companies and institutions to offer accredited courses and certifications, adding credibility to your offerings."
     
  },
  {
    icon: icon4,
    title: "Innovative Technology",
    description:
      "Utilize cutting-edge technology, such as augmented reality or virtual reality, to create immersive learning experiences."
  },{
    icon: icon5,
    title: "Responsive Design",
    description:
     "Provide exceptional customer support and assistance to students and educators."
  },
  {
    icon: icon6,
    title: "Analytics and Insights",
    description:
     "Offer detailed progress tracking and analytics to help students and teachers monitor performance and make data-driven decisions."
  },
];

  return (
    <div className="features-container">
      <div className="features-content">
        <div className="main-info">
          <h1 className="main-head">Our competitive advantage</h1>
        </div>

        <div className="features-grid">
          {features.map((item, index) => (
            <div className={`features-card ${item.cardClass}`} key={index}>
              <div className="icon-img">
                <img src={item.icon} alt="icon" className="feature-svg" />
              </div>
              <div className="feature-title mb-1">{item.title}</div>
              <div className="feature-description ">{item.description }</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Features;