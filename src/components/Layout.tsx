import { ReactNode, useState } from "react";
import { Link } from "react-router-dom";

export default function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-gray-900">
            LearnLoop
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 text-sm">
            <Link to="/dashboard" className="hover:text-blue-600">Dashboard</Link>
            <Link to="/quiz" className="hover:text-blue-600">Quiz</Link>
            <Link to="/profile" className="hover:text-blue-600">Profil</Link>
            <Link to="/logout" className="hover:text-red-500">Logout</Link>
          </nav>

          {/* Mobile Burger */}
          <button
            className="md:hidden text-gray-700 focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden px-4 pb-4">
            <Link to="/dashboard" className="block py-1">Dashboard</Link>
            <Link to="/quiz" className="block py-1">Quiz</Link>
            <Link to="/profile" className="block py-1">Profil</Link>
            <Link to="/logout" className="block py-1 text-red-500">Logout</Link>
          </div>
        )}
      </header>

      {/* Content */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 text-center text-sm text-gray-600 py-4">
        © 2025 LearnLoop. Alle Rechte vorbehalten.
      </footer>
    </div>
  );
}
