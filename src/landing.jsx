import { profile, hero, getWhatsAppUrl } from "./data/site";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="section-shell hero-grid">
        <div className="hero-copy">
          <p className="availability"><span aria-hidden="true" />Available</p>
          <p className="hero-kicker">Hello, I'm</p>
          <h1>{profile.name}</h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-intro">{hero.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View My Projects <FaArrowRight aria-hidden="true" /></a>
            <a className="button button-secondary" href="#contact">Let's Connect</a>
            <a className="button button-whatsapp" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Prakhar on WhatsApp">
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Profile">
          <div className="profile-frame">
            <img src={profile.image} alt={profile.imageAlt} width="640" height="640" fetchPriority="high" />
          </div>
          <div className="floating-chip chip-one">Frontend</div>
          <div className="floating-chip chip-two">MERN</div>
          <div className="floating-chip chip-three">SEO</div>
        </div>
      </div>
    </section>
  );
}
