import avatar1 from "../assets/icon/avatar1.png";
import avatar2 from "../assets/icon/avatar2.png";
import avatar3 from "../assets/icon/avatar3.png";

function Testimonials() {
  const testimonials = [
  {
    img: avatar1,
    name: "Sarah Johnson",
    role: "8th Grade English Teacher",
    description:
      "StudySync revolutionized my classroom! Engaging content and teacher resources make learning enjoyable. Highly recommended for educators.",
  },
  {
    img: avatar2,
    name: "Mark Davis",
    role: "Parent",
    description:
      "StudySync transformed our family's learning journey. Safe, interactive, and progress tracking features are invaluable for parents.",
  },
  {
    img: avatar3,
    name: "Dr. James",
    role: "School Administrator",
    description:
      "A true game-changer! Flexible content, tailored assessments, and excellent support. Integral to our school district's success.",
  },
];

  return (
   <div className="testimonial-container">
  <h2 className="testimonial-head">
    What Others Say About Us
  </h2>

  <div className="testimonial-grid">
    {testimonials.map((item, index) => (
      <div className="testimonial-card" key={index}>
        
        {/* Paragraph inside card */}
        <p className="testimonial-text">
          {item.description}
        </p>

        <img
          src={item.img}
          alt={item.name}
          className="Avatar-image"
        />

        <h3 className="avatar-name">{item.name}</h3>
        <p className="avatar-description">{item.role}</p>

      </div>
    ))}
  </div>
</div>
  );
}

export default Testimonials;