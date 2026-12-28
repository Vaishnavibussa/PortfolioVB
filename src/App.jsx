import "./app.scss"
import Contact from "./components/contact/Contact";
import Cursor from "./components/cursor/Cursor";
import Footer from "./components/footer/Footer";
import Myself from "./components/myself/Myself";
import Navbar from "./components/navbar/Navbar";
import Portfolio from "./components/portfolio/Portfolio";
import Services from "./components/services/Services";
import Achievements from "./components/achievements/Achievements";

const App = () => {
  return <div className="site-shell">
    <Cursor />
     {/* <h1>Hello</h1> */}
    <section id="Homepage">
      <Navbar />
      <Myself />
    </section>
    <section id="About" className="about-section">
      <div className="about-content">
        <p className="section-kicker">About</p>
        <h2>Engineering dependable systems with measurable impact.</h2>
        <p>
          I am a software engineer working across enterprise backend systems,
          data integration, REST APIs, and AI-driven products. My approach combines
          strong engineering fundamentals, thoughtful system design, and an accountable focus on production outcomes.
        </p>
        <div className="about-metrics">
          <div><strong>9.24</strong><span>CGPA</span></div>
          <div><strong>50%</strong><span>Efficiency improved</span></div>
          <div><strong>3×</strong><span>Hackathon winner</span></div>
        </div>
      </div>
    </section>
    <section id="Experience"><Services /></section>
    {/* <section id="Potfolio" ><Parallax type="portfolio"/></section> */}
    <Portfolio />
    <section id="Achievements"><Achievements /></section>
    <section id="Contact">

    <Contact />  
    </section> 
        <section className="footer-section">
      <Footer />
    </section>
    
    {/* <section><Test/></section> */}
  </div>;
};

export default App;
