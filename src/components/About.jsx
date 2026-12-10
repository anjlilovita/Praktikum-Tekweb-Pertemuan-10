
function About() {
  const bio = "Saya adalah mahasiswa Program Studi Sistem Informasi di Universitas Ahmad Dahlan yang memiliki ketertarikan dalam bidang teknologi informasi, pemrograman, dan pengembangan website.";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "MySQL"
  ];

  return (
    <section className="section" id="about">
      <h2>Tentang Saya</h2>
      <p className="bio">{bio}</p>

      <h3 id="skills">Keahlian</h3>

      <div className="skills">
        {skills.map((skill, index) => (
          <span className="skill-item" key={index}>
            {skill}
          </span>
        ))}
      </div>

      {skills.length > 0 ? (
        <p className="skill-note">
          Saya terus belajar dan mengembangkan kemampuan di bidang teknologi.
        </p>
      ) : (
        <p>Belum ada keahlian yang ditambahkan.</p>
      )}
    </section>
  );
}

export default About;
