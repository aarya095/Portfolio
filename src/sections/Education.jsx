
import "./Education.css";


const education = {
  chapter: "THE PRESENT CHAPTER",
  institution: "Atharva College of Engineering",
  affiliation: "Degree College, Affiliated with Mumbai University",
  degree: "B.E. in Information Technology",
  location: "Mumbai",
  years: "2023 – 2027",
  note: "A journey that challenged me, broadened my perspective, and helped me become more capable and independent.",
  logo: "/images/college-logo.png",
};


function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-heading">
        <h2>Education</h2>
      </div>

      <div className="education-card">
        <div className="education-logo">
          <img
            src={education.logo}
            alt={`${education.institution} logo`}
          />
        </div>

        <article className="education-content">
          <h3>{education.institution}</h3>

          <p className="education-level">
            {education.affiliation}
          </p>

          <div className="education-details">
            <span>{education.degree}</span>
            <span>{education.location}</span>
            <span>{education.years}</span>
          </div>

          <p className="education-note">
            {education.note}
          </p>
        </article>
      </div>
    </section>
  );
}

export default Education;