import "../styles/Banner.css";
import banner from '../assets/banner.png'
function Banner() {
  return (
    <section className="banner" id="home">
      <div className="banner-container">

        {/* =========================
            LEFT CONTENT
        ========================== */}

        <div className="banner-content">

          <p className="banner-intro">
            Hello, I'm
          </p>

          <h1 className="banner-title">
            Nazifa Khan
          </h1>

          <h2 className="banner-role">
            Frontend Developer
          </h2>

          <p className="banner-description">
            I build responsive, interactive and user-friendly
            web applications using modern frontend technologies.
          </p>

          <div className="banner-tech">

            <span>React</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>

          </div>

          <div className="banner-buttons">

            <a
              href="#projects"
              className="banner-btn primary-btn"
            >
              View My Projects
              <span>↗</span>
            </a>

          </div>

          <div className="banner-socials">

            <a
              href="https://github.com/nazifakhan/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <span>/</span>

            <a href="mailto:nazifakhan58@gmail.com">
              Email
            </a>

          </div>

        </div>


        {/* =========================
            RIGHT IMAGE
        ========================== */}

        <div className="banner-visual">

          <div className="banner-glow"></div>

          <div className="image-frame">

            <img
              src={banner}
              alt="Female frontend developer working on code"
              className="developer-image"
            />

          </div>

          {/* Floating React badge */}

          <div className="floating-badge react-badge">
            <span>⚛</span>
            <small>React</small>
          </div>

          {/* Floating JS badge */}

          <div className="floating-badge js-badge">
            <span>JS</span>
            <small>JavaScript</small>
          </div>

          {/* Floating HTML badge */}

          <div className="floating-badge html-badge">
            <span>5</span>
            <small>HTML</small>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Banner;