import fotoProfil from "../assets/foto profil.jpeg";
import "../App.css";

function Header() {
  const nama = "Anjli Lovita Angrelina";
  const tagline = "Mahasiswa Sistem Informasi Semester 3";

  return (
    <>
      <nav className="navbar">
        <h2>MyPortfolio.</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
        </ul>
      </nav>

      <header className="header" id="home">
        <div className="header-content">
          <img
            src={fotoProfil}
            alt="Foto Profil"
            className="profile-photo"
          />

          <div>
            <p>HALO, SAYA</p>
            <h1>{nama}</h1>
            <p>{tagline}</p>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
