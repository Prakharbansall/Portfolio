import Nav from "./nav.jsx";
import "./App.css";
import Hero from "./landing.jsx";
import ProjectCard from "./Project.jsx";
import AboutMe from "./AboutMe.jsx";
import ContactSayHi from "./footer.jsx";
import Certificate from "./certificate.jsx";
import Skills from "./Skills.jsx";
import SeoSection from "./SeoSection.jsx";
import WhatsAppFloat from "./components/WhatsAppFloat.jsx";
import JsonLd from "./components/JsonLd.jsx";

function App() {
  return (
    <div className="App">
      <JsonLd />
      <a href="#home" className="skip-link">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <AboutMe />
        <Skills />
        <ProjectCard />
        <SeoSection />
        <Certificate />
        <ContactSayHi />
      </main>
      <WhatsAppFloat />
    </div>
  );
}

export default App;
