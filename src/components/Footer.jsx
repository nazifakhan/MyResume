import "../styles/Footer.css";
import {
  FaGithub,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">
      <p className="footer-text">
        © {new Date().getFullYear()} <span>Khan Nazifa</span> • Built with ❤️
        using React.js
      </p>

      <div className="footer-icons">
        <a href="mailto:nazifakhan58@gmail.com" aria-label="Email">
          <FaEnvelope />
        </a>

        <a
          href="https://github.com/nazifakhan"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        <button
          className="top-btn"
          onClick={scrollToTop}
          aria-label="Back to Top"
        >
          <FaArrowUp />
        </button>
      </div>
    </footer>
  );
};

export default Footer;