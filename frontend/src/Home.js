import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Import useLocation
import logo from './logo_brown_no_bg.png';
import ladyImage from './homepage_lady.png'; // Import the lady image
import judgeImage from './vision_manorder.gif';
import aibotimage from './ai_gets_smarter_robot.gif';
import seamless from './Seamless_and_intuitive.gif';
import trust from './trust_in_data_paper.gif';
import save from './save_time_win_cases.gif';
import search from './search-icon.png';
import './Home.css';

function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const visionRef = useRef(null);


  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/search?query=${encodeURIComponent(query)}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [query]);

  // Scroll to vision-container if state indicates so
  useEffect(() => {
    if (location.state && location.state.scrollToVision) {
      visionRef.current?.scrollIntoView({ behavior: 'smooth' });
      // Clear the state after scrolling
      window.history.replaceState({}, document.title);
    }
  }, [location]); // Run the effect when the location changes

  return (
    <div className="home">
      <header className="header">
        <div className="logo-img">
          <img src={logo} alt="Logo" />
        </div>
        <div className="logo">
          <h1>LEGAL LOOKUP</h1>
          <p>A free, AI-powered research tool for legal case searches</p>
        </div>
      </header>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search"
          className="search-box"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="search-button" onClick={handleSearch}>
          <img src={search} alt="search-icon" />
        </button>
      </div>

      <img src={ladyImage} alt="Lady Justice" className="lady-image" />

      <div ref={visionRef} id="vision-container" className="vision-container">
        <img src={judgeImage} alt="Judge" className="judge-image" />
        <div className="vision-text">
          <h2>VISION</h2>
          <p>
            The vision for this website is to empower the judiciary with
            cutting-edge AI technology, providing judges and legal professionals
            with an intuitive platform to enhance decision-making, ensure
            fairness, and improve judicial efficiency.
          </p>
        </div>
      </div>

      <div id="tailored-container" className="tailored-container">
        <div className="tailored-text">
          <h2>Tailored Just for You:</h2>
          <p>
            Our AI understands your jurisdiction’s unique legal landscape,
            delivering region-specific results for unbeatable accuracy.
          </p>
        </div>
      </div>

      <div className="ai-bot-container">
        <img src={aibotimage} alt="AI Bot" className="ai-bot-img" />
        <div className="ai-text">
          <h2>AI That Gets Smarter:</h2>
          <p>
            Our system evolves with every case, growing sharper and more
            effective every time you use it, keeping you ahead of the curve.
          </p>
        </div>
      </div>

      <div className="seamless-container">
        <img src={seamless} alt="seamless" className="seamless-img" />
        <div className="seamless-text">
          <h2>Seamless and Intuitive:</h2>
          <p>
            With a sleek, user-friendly interface, finding the legal answers you
            need is as easy as clicking a button.
          </p>
        </div>
      </div>

      <div className="trust-container">
        <img src={trust} alt="trust" className="trust-img" />
        <div className="trust-text">
          <h2>Trust in Fresh, Reliable Data:</h2>
          <p>
            Rest easy knowing our platform’s data is rigorously updated and
            scrubbed for accuracy, giving you the best, most reliable results.
          </p>
        </div>
      </div>

      <div className="save-container">
        <img src={save} alt="save" className="save-img" />
        <div className="save-text">
          <h2>Save Time, Win Cases:</h2>
          <p>
            Supercharge your workflow with instant access to the most relevant
            cases, freeing up your time for bigger victories.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
