import { useNavigate } from "react-router-dom";
import "../styles/logo.css";

function Logo() {
  const navigate = useNavigate();

  return (
    <div className="brand" onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
      
      <div className="logo-text">
        SC<span></span>PERA
      </div>

      <div className="tagline">
        <span className="line"></span>
        THE ART OF SELECTION
        <span className="line"></span>
      </div>

    </div>
  );
}

export default Logo;