import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PageHome() {
  const username = localStorage.getItem("username");
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center p-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-blue-900">LearnLoop</h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-4">
          <span className="text-sm text-purple-700 flex items-center gap-1">
            <i className="fas fa-user"></i> {username}
          </span>
          <button onClick={() => navigate("/profile")} className="px-3 py-1 bg-white rounded shadow">
            Mein Profil
          </button>
          <button onClick={logout} className="px-3 py-1 bg-white rounded shadow">
            Logout
          </button>
        </nav>

        {/* Hamburger für Mobile */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-2xl">
            ☰
          </button>
        </div>
      </header>

      {/* Mobiles Menü */}
      {menuOpen && (
        <nav className="flex flex-col items-end p-4 gap-2 md:hidden bg-gray-100">
          <span className="text-sm text-purple-700 flex items-center gap-1">
            <i className="fas fa-user"></i> {username}
          </span>
          <button onClick={() => navigate("/profile")} className="px-3 py-1 bg-white rounded shadow w-full text-right">
            Mein Profil
          </button>
          <button onClick={logout} className="px-3 py-1 bg-white rounded shadow w-full text-right">
            Logout
          </button>
        </nav>
      )}

      {/* Hauptinhalt zentriert */}
      <main className="flex-grow flex flex-col justify-center items-center text-center p-6">
        <h2 className="text-2xl font-semibold mb-2">Willkommen zurück, {username}!</h2>
        <p className="mb-4">Das ist dein Homescreen 🏡</p>

        <section className="mb-6">
          <h3 className="text-lg font-semibold">Quiz starten</h3>
          <p>Teste dein Wissen mit spannenden Fragen.</p>
        </section>

        <section>
          <h3 className="text-lg font-semibold">Weiterlernen</h3>
          <p>Greife auf deine Lerninhalte zu und mache weiter.</p>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 p-4">
        © 2025 LearnLoop. Alle Rechte vorbehalten.
      </footer>
    </div>
  );
}
