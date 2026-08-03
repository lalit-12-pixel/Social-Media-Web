
import "./About.css";
import { GoDiscussionClosed } from "react-icons/go";
import { HiOutlineLightBulb } from "react-icons/hi";
import { LuNotebookPen } from "react-icons/lu";
import { FaBrain, FaUsers, FaPenNib } from "react-icons/fa";
import { Link } from "react-router-dom";
 import { FaUserGraduate, FaPenFancy, FaChalkboardTeacher, FaShieldAlt } from "react-icons/fa";



const AboutPage = () => {
  return (
    <div className="home">

      {/* NAVBAR */}
      <div className="navbar">
        <div className="logo">
          <img className="logo-icon" src="/logo5.png" alt="Qubic Logo" />
          <div className="logo-container">
            <span className="logo-text">Qubic</span>
            <span className="logo-tagline">Where Ideas Connect</span>
          </div>
        </div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Explore</li>
          <li>Write</li>
        </ul>

        <Link to="/signup">
          <button className="btn-primary">Get Started</button>
        </Link>
      </div>

      {/* HERO */}
      <section className="hero">
        <h1>
          A calm place for thinking,<br />
          opinions & meaningful dialogue
        </h1>

        <p style={{fontSize:"1rem"}}>
          Built for people who believe ideas deserve depth, not noise.
        </p>


        <div className="hero-buttons">
          <Link to="/">
            <button className="btn-secondary">Join the Discussion</button>
          </Link>
           <Link to="/faqs">
          <button className="btn-outline">Learn More</button>
          </Link>
        </div>
      </section>


      <section className="features">
        <h2>Why Qubic Exists</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <FaBrain size={36} className="icon" />
            <h3>Think Before Reacting</h3>
            <p>
              We slow down conversations so ideas form through reflection,
              not impulse.
            </p>
          </div>

          <div className="feature-card">
            <FaPenNib size={36} className="icon" />
            <h3>Writing Over Scrolling</h3>
            <p>
              Long-form thinking beats endless scrolling and shallow reactions.
            </p>
          </div>

          <div className="feature-card">
            <FaUsers size={36} className="icon" />
            <h3>Respectful Community</h3>
            <p>
              Designed to encourage understanding, not outrage.
            </p>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="features">
        <h2>Core Features</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <LuNotebookPen size={40} className="icon" />
            <h3>Thought-First Posts</h3>
            <p>Ideas matter more than engagement tricks.</p>
          </div>

          <div className="feature-card">
            <GoDiscussionClosed size={40} className="icon-msg" />
            <h3>Meaningful Discussions</h3>
            <p>Replies that add insight, not noise.</p>
          </div>

          <div className="feature-card">
            <HiOutlineLightBulb size={45} className="icon" />
            <h3>Ideas Over Popularity</h3>
            <p>Reputation comes from clarity, not likes.</p>
          </div>
        </div>
      </section>

      {/* DIFFERENT */}
      <section className="features">
        <h2>What Makes Qubic Different?</h2>

        <div className="audience-grid">
          <span>Structured discussions</span>
          <span>Insight-based reputation</span>
          <span>Anonymous or real identity</span>
          <span>Built for thinkers & learners</span>
        </div>
      </section>

      {/* WHO IS IT FOR */}
    

<section className="audience">
  <h2>Who Is Qubic For?</h2>

  <div className="audience-grid">
    <div className="audience-item">
      <FaUserGraduate className="audience-icon" />
      <span>Students & Learners</span>
    </div>

    <div className="audience-item">
      <FaPenFancy className="audience-icon" />
      <span>Writers & Thinkers</span>
    </div>

    <div className="audience-item">
      <FaChalkboardTeacher className="audience-icon" />
      <span>Creators & Educators</span>
    </div>

    <div className="audience-item">
      <FaShieldAlt className="audience-icon" />
      <span>People tired of toxic platforms</span>
    </div>
  </div>
</section>


      {/* CLOSING */}
      <section style={{ margin: "2rem 0" }}>
        <h3
          style={{
            textAlign: "center",
            fontWeight: "700",
            fontSize: "1.3rem",
            color: "#192d3c",
          }}
        >
          Think better. Speak clearer.
        </h3>
        <p style={{ textAlign: "center", opacity: "0.85" }}>
          Qubic isn’t louder social media — it’s smarter conversation.
        </p>
      </section>

      <footer className="footer-about">
        <p style={{margin:"0",padding:"0",color:"#fofofo"}}>© 2025 Qubic. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutPage;
