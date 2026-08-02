import "../styles/Contact.css";
import{FaEnvelope,FaPhoneAlt,FaGithub,FaWhatsapp}from"react-icons/fa";

function Contact(){
return(
<section className="contact-section" id="contact">
<div className="contact-container">

<div className="contact-left">
<span className="contact-tag">CONTACT</span>
<h2>Let's Work Together</h2>

<p>
I'm currently looking for <span>Frontend Developer Internship</span>, <span>Part-Time</span>, and <span>Work From Home</span> opportunities where I can apply my skills, contribute to real-world projects, and continue growing as a developer. Feel free to reach out if you have an opportunity or would like to collaborate.
</p>

<div className="contact-info">
<div className="info-item">
<FaEnvelope className="info-icon"/>
<div>
<h4>Email</h4>
<p>nazifakhan58@gmail.com</p>
</div>
</div>

<div className="info-item">
<FaPhoneAlt className="info-icon"/>
<div>
<h4>Phone</h4>
<p>+91 XXXXX XXXXX</p>
</div>
</div>

</div>

<div className="social-links">
<a href="https://github.com/nazifakhan/" target="_blank" rel="noreferrer"><FaGithub/></a>
<a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer"><FaWhatsapp/></a>
</div> 
</div>

</div>
</section>
);
}

export default Contact;