import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarButtons = [
    { label: "Profil", path: "/profil" },
    { label: "Verlauf", path: "/profil/history" },
    { label: "Meine Quizze", path: "/profil/quiz" },
    { label: "Meine Kurse", path: "/profil/kurse" },
    { label: "Einstellungen", path: "/profil/settings" },
  ];

  return (
    <div className="sidebar-container">
      <div className="sidebar">
        {sidebarButtons.map(({ label, path }) => (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={location.pathname === path ? "active" : ""}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
