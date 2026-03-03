import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Home() {
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const fullText = "Role Based Dashboard using React";

  useEffect(() => {
    let i = 0;
    const typing = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typing);
    }, 100);
    return () => clearInterval(typing);
  }, []);

  return (
    <div className="home-container">

      {/* Floating Circles */}
      <div className="circle c1"></div>
      <div className="circle c2"></div>
      <div className="circle c3"></div>

      <div className="home-content text-center text-white">

        <h1 className="main-title">🌍 {text}</h1>

        <p className="subtitle">
          A modern web application demonstrating Multipage Navigation,
          Role-Based Access Control, API Integration and Beautiful UI Design.
        </p>

        {/* Feature Cards */}
        <div className="row mt-5">
          <div className="col-md-4">
            <div className="feature-card">
              <h5>🔐 Role Based Access</h5>
              <p>Separate dashboards for Admin & User.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h5>🌤 API Integration</h5>
              <p>Weather & Product API connected dynamically.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card">
              <h5>🎨 Modern UI</h5>
              <p>Glassmorphism, animations & Bootstrap styling.</p>
            </div>
          </div>
        </div>

        <button
          className="home-btn"
          onClick={() => navigate("/login")}
        >
          Enter Dashboard →
        </button>

      </div>

    </div>
  );
}

export default Home;