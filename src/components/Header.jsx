import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState("");

  function handleSearchSubmit(e) {
    e.preventDefault();
    navigate(`/pesquisa?q=${encodeURIComponent(searchInput)}`);
  }

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="site-header">
      <Link to="/" className="logo">
        Film{"{IN}"}hos
      </Link>

      <nav className="nav-bar">
        <Link to="/">Home</Link>
        <Link to="/pesquisa">Pesquisa</Link>
        {isAuthenticated && <Link to="/favoritos">Favoritos</Link>}
        {isAuthenticated && <Link to="/assistidos">Assistidos</Link>}
        {isAuthenticated && <Link to="/minhas-reviews">Minhas Reviews</Link>}
      </nav>

      <form className="header-search" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          placeholder="Pesquisar filmes..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button type="submit">Buscar</button>
      </form>

      <div className="header-auth">
        {isAuthenticated ? (
          <>
            <Link to={`/usuarios/${user.id}`}>{user.fullName || user.email}</Link>
            <button onClick={handleLogout}>Sair</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/cadastro">Cadastro</Link>
          </>
        )}
      </div>
    </header>
  );
}
