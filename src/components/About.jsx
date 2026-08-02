import "../styles/About.css";
import {FaReact,FaCode,FaLaptopCode,FaLightbulb} from "react-icons/fa";

function About(){
return(
<section className="about-section" id="about">
<div className="about-container">
<div className="about-left">
<p className="section-tag">ABOUT ME</p>
<h2>Crafting Modern <span>Web Experiences</span></h2>
<p className="about-text">
I'm a frontend developer who loves creating clean, responsive, and interactive websites with a strong focus on user experience. My journey in web development has allowed me to build projects ranging from responsive portfolios and dashboard applications to CRUD systems and API-based applications.
</p>
<p className="about-text">
I believe in writing clean, maintainable code and continuously learning new technologies to become a better software developer every day.
</p>
<a href="#projects" className="about-btn">View My Projects</a>
</div>

<div className="about-right">
<div className="about-card">
<div className="icon"><FaReact/></div>
<h3>Frontend</h3>
<p>Building responsive and interactive interfaces with React.</p>
</div>

<div className="about-card">
<div className="icon"><FaCode/></div>
<h3>Clean Code</h3>
<p>Writing maintainable and scalable code following best practices.</p>
</div>

<div className="about-card">
<div className="icon"><FaLaptopCode/></div>
<h3>Projects</h3>
<p>Developed dashboards, CRUD apps, portfolios and API projects.</p>
</div>

<div className="about-card">
<div className="icon"><FaLightbulb/></div>
<h3>Learning</h3>
<p>Always exploring modern technologies and improving every day.</p>
</div>
</div>
</div>
</section>
);
}

export default About;