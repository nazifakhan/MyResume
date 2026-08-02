import {useState} from "react";
import "../styles/Navbar.css";

function Navbar(){

const[menuOpen,setMenuOpen]=useState(false);

const handleNavClick=()=>{
setMenuOpen(false);
};

return(
<header className="navbar">
<div className="navbar-container">

<a href="/" className="navbar-logo" onClick={handleNavClick}>
NAZIFA<span>.</span>
</a>

<nav className={`navbar-menu ${menuOpen?"menu-open":""}`}>

<a href="/" className="navbar-link active" onClick={handleNavClick}>
Home
</a>

<a href="#about" className="navbar-link" onClick={handleNavClick}>
About
</a>

<a href="#skills" className="navbar-link" onClick={handleNavClick}>
Skills
</a>

<a href="#projects" className="navbar-link" onClick={handleNavClick}>
Projects
</a>

<a href="#contact" className="navbar-link" onClick={handleNavClick}>
Contact
</a>

</nav>

<div className="navbar-actions">


<button
className={`hamburger ${menuOpen?"hamburger-active":""}`}
onClick={()=>setMenuOpen(!menuOpen)}
aria-label="Toggle Menu"
aria-expanded={menuOpen}
>
<span></span>
<span></span>
<span></span>
</button>

</div>

</div>
</header>
);
}

export default Navbar;