import './Header.css'

function Header(){
    return (
       <section>
           <nav className="navbar">
             <a className="nav-brand" href="#top" aria-label="Return to top">RM</a>
             <div className="nav-links">
               <a href="https://www.linkedin.com/in/Mochesane" target="_blank" rel="noopener noreferrer">LinkedIn</a>
               <a href="mailto:kmochesane65@gmail.com">Email</a>
               <a className="nav-resume" href="RMochesane - Full-Stack Software Developer CV.pdf" target="_blank" rel="noopener noreferrer">Resume / CV</a>
             </div>
           </nav>
       </section>
    );
}


export default Header