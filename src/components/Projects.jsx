import "../styles/Projects.css";
import ToDo from "../assets/To_Do.png";
import CarInfo from "../assets/CarInfo.png";
import TicTacToe from "../assets/TicTacToe.png";



const projects = [
  {
    category: "REACT + NODE",
    title: "Car Admin Dashboard",
    description: "A responsive admin dashboard for managing cars, categories, banners, featured vehicles, and customer inquiries with secure authentication.",
    image: CarInfo,
    live: "https://autolux-frontend-tau.vercel.app/",
    github: "https://github.com/nazifakhan/AUTOLUX-frontend"
  },
  {
    category: "JAVASCRIPT",
    title: "To-Do List App",
    description: "A simple and efficient task manager to organize your daily tasks.",
    image: ToDo,
    live: "https://quicknotedemo.netlify.app/",
    github: "https://github.com/nazifakhan/JavaScript_TodoList"
  },
  {
    category: "JAVASCRIPT",
    title: "Tic Tac Toe Game",
    description: "A responsive Tic-Tac-Toe game built with JavaScript featuring turn-based gameplay, winner detection, draw logic, and a restart option.",
    image: TicTacToe,
    live: "https://toetap.netlify.app/",
    github: "https://github.com/nazifakhan/Tic-Tac-toe-Game"
  },
  {
    category: "FULL STACK",
    title: "Glamora – Makeup E-Commerce Website",
    description: "A full-stack makeup e-commerce platform built using HTML, CSS, React.js, Node.js, Express.js, and MongoDB. Features product browsing, category filtering, search and sorting, user authentication, shopping cart, wishlist, order management, and an admin dashboard for managing products and website content. Includes a responsive UI and secure backend integration.",
    live: "https://glamorafrontend.vercel.app/",
    github: "https://github.com/nazifakhan/glamora_frontend"
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="projects-heading">
          <span className="projects-label">PROJECTS</span>
          <h2>My Recent <span>Work</span></h2>
          <p>A collection of projects I've built using modern<br className="desktop-break" /> technologies and best practices.</p>
          <div className="heading-line"></div>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-image-wrapper">
                <span className="project-category">{project.category}</span>
                <a href={project.live} target="_blank" rel="noreferrer" className={`project-image-link${project.image ? "" : " glamora-preview"}`} aria-label={`View ${project.title} live`}>
                  {project.image ? (
                    <img src={project.image} alt={project.title} className="project-image" />
                  ) : (
                    <span className="glamora-preview-content">
                      <span className="glamora-wordmark">GLAMORA</span>
                      <span className="glamora-tagline">Beauty, redefined</span>
                      <span className="glamora-products" aria-hidden="true">
                        <span></span><span></span><span></span>
                      </span>
                    </span>
                  )}
                  <div className="image-overlay">
                    <span>VIEW LIVE ↗</span>
                  </div>
                </a>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-divider"></div>
                <div className="project-buttons">
                  <a href={project.live} target="_blank" rel="noreferrer" className="live-button">LIVE DEMO <span>↗</span></a>
                  <a href={project.github} target="_blank" rel="noreferrer" className="github-button">GITHUB <span>●</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <a href="#projects" className="view-all-button">VIEW ALL PROJECTS <span>→</span></a>
      </div>
    </section>
  );
}

export default Projects;