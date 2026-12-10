
function Projects() {
  const projects = [
    {
      id: 1,
      name: "Website Profil",
      description: "Website sederhana untuk menampilkan informasi dan profil pribadi."
    },
    {
      id: 2,
      name: "Aplikasi To-Do List",
      description: "Aplikasi sederhana untuk mencatat dan mengelola daftar kegiatan."
    },
    {
      id: 3,
      name: "Database Mahasiswa",
      description: "Pembuatan database sederhana untuk menyimpan data mahasiswa."
    }
  ];

  return (
    <section className="section" id="projects">
      <h2>Proyek Saya</h2>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
