import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Clapperboard, Search, User, Heart, Eye, Star, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "./Header.css";

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Fecha o dropdown ao clicar fora dele
  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSearchSubmit(e) {
    e.preventDefault();
    navigate(`/pesquisa?q=${encodeURIComponent(searchInput)}`);
  }

  async function handleLogout() {
    setMenuOpen(false);
    await logout();
    navigate("/");
  }

  return (
    <header className="site-header">
      <Link to="/" className="logo">
        <Clapperboard size={22} strokeWidth={2.2} />
        <span>
          Film<span className="logo-highlight">{"{IN}"}</span>hos
        </span>
      </Link>

      <nav className="nav-bar">
        <Link to="/">Home</Link>
        <Link to="/pesquisa">Pesquisa</Link>
      </nav>

      <form className="header-search" onSubmit={handleSearchSubmit}>
        <Search size={16} className="header-search-icon" />
        <input
          type="text"
          placeholder="Pesquisar filmes..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
      </form>

      <div className="header-account" ref={menuRef}>
        {isAuthenticated ? (
          <>
            <button
              className="account-trigger"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Menu da conta"
            >
              <User size={18} />
            </button>

            {menuOpen && (
              <ul className="account-dropdown">
                <li>
                  <Link to="/favoritos" onClick={() => setMenuOpen(false)}>
                    <Heart size={16} /> Favoritos
                  </Link>
                </li>
                <li>
                  <Link to="/assistidos" onClick={() => setMenuOpen(false)}>
                    <Eye size={16} /> Assistidos
                  </Link>
                </li>
                <li>
                  <Link to="/minhas-reviews" onClick={() => setMenuOpen(false)}>
                    <Star size={16} /> Avaliações
                  </Link>
                </li>
                <li>
                  <Link to={`/usuarios/${user.id}`} onClick={() => setMenuOpen(false)}>
                    <User size={16} /> Meu perfil
                  </Link>
                </li>
                <li className="dropdown-divider" />
                <li>
                  <button className="logout-item" onClick={handleLogout}>
                    <LogOut size={16} /> Sair
                  </button>
                </li>
              </ul>
            )}
          </>
        ) : (
          <div className="header-auth-links">
            <Link to="/login">Login</Link>
            <Link to="/cadastro">Cadastro</Link>
          </div>
        )}
      </div>
    </header>
  );
}
