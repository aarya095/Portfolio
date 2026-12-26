
import "./Education.css";


const education = {
  chapter: "THE PRESENT CHAPTER",
  institution: "Atharva College of Engineering",
  affiliation: "Degree College, Affiliated with Mumbai University",
  degree: "B.E. in Information Technology",
  location: "Mumbai",
  years: "2023 – 2027",
  note: "A journey that challenged me, broadened my perspective, and helped me become more capable and independent.",
};

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-heading">
        <p className="eyebrow">MY ACADEMIC JOURNEY</p>

        <h2>Where I am today.</h2>

        <p className="education-intro">
          My journey in engineering and the experiences
          that have shaped my learning along the way.
        </p>
      </div>

      <div className="education-card">
        <article className="education-item">
          <div className="education-marker">
            <span>01</span>
          </div>

          <div className="education-content">
            <p className="education-chapter">
              {education.chapter}
            </p>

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
          </div>
        </article>
      </div>
    </section>
  );
}

export default Education;
