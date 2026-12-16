import Header from "./Header.jsx"
import Cards from "./Cards.jsx"
import SnippetBand from "./Snippet.jsx"
import Footer from "./Footer.jsx"
import AboutMe from "./AboutMe.jsx"
import Projects from "./Projects.jsx"


function App() {
   return(
    <div className="app-shell" id="top">
    
    <Header/>
    <SnippetBand/>
    <AboutMe/>
    <Cards/>
    <Projects/>
    <Footer/>
    </div>
   );
}



export default App
