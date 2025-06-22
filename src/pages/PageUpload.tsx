import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import "./PageUpload.css";

export default function PageUpload() {
  const navigate = useNavigate();
  return (
    <Layout>
      <button className="zurueck-button" onClick={() => navigate(-1)}>
        ← Zurück
      </button>
      <div className="upload-wrapper">
        <h1>Lade deinen eigenen Kontent hoch!</h1>
        <div className="upload-options">
          <div className="upload-card-wrapper">
            <Link to="/kurs-erstellen" className="upload-card-inner">
              <span className="plus">+</span>
              <span className="label">Kurs erstellen</span>
            </Link>
          </div>

          <div className="upload-card-wrapper quiz-gradient">
            <Link to="/quiz-erstellen" className="upload-card-inner">
              <span className="plus">+</span>
              <span className="label">Quiz erstellen</span>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
