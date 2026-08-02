import "../styles/Skills.css";
import{FaJava,FaPython,FaReact,FaHtml5,FaCss3Alt,FaJsSquare,FaNodeJs,FaFigma}from"react-icons/fa";
import{SiTailwindcss,SiBootstrap,SiExpress,SiMongodb}from"react-icons/si";

const skills=[
{icon:<FaJava/>,name:"Java"},
{icon:<FaPython/>,name:"Python"},
{icon:<FaReact/>,name:"React"},
{icon:<FaHtml5/>,name:"HTML5"},
{icon:<FaCss3Alt/>,name:"CSS3"},
{icon:<FaJsSquare/>,name:"JavaScript"},
{icon:<SiTailwindcss/>,name:"Tailwind CSS"},
{icon:<SiBootstrap/>,name:"Bootstrap"},
{icon:<FaNodeJs/>,name:"Node.js"},
{icon:<SiExpress/>,name:"Express.js"},
{icon:<SiMongodb/>,name:"MongoDB"},
{icon:<FaFigma/>,name:"Figma"},

];

function Skills(){
return(
<section className="skills-section" id="skills">
<div className="skills-container">
<div className="skills-heading">
<span className="skills-tag">MY SKILLS</span>
<h2>Technologies <span>I Use</span></h2>
<p>Here are the technologies and tools I use to build responsive, modern and user-friendly web applications.</p>
</div>

<div className="skills-grid">
{skills.map((skill,index)=>(
<div className="skill-card" key={index}>
<div className="skill-icon">{skill.icon}</div>
<h3>{skill.name}</h3>
</div>
))}
</div>
</div>
</section>
)
}
export default Skills;