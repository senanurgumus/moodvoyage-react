import { Link, NavLink, useNavigate } from "react-router-dom";
import { getCurrentUser, logoutCurrentUser } from "../utils/authStorage";

function Navbar() {
  const navigate = useNavigate();

  const currentUser = getCurrentUser();
  const isLoggedIn = localStorage.getItem("moodvoyageLoggedIn") === "true";

  function handleLogout() {
    logoutCurrentUser();
    navigate("/login");
  }

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">✦</span>
        MoodVoyage
      </Link>

      <div className="nav-links">
        <NavLink to="/">Ana Sayfa</NavLink>
        <NavLink to="/mood">Mood Seç</NavLink>
        <NavLink to="/explore">Keşfet</NavLink>
        <NavLink to="/map">Harita</NavLink>
        <NavLink to="/ai">AI Asistan</NavLink>

        {isLoggedIn && currentUser ? (
          <>
            <NavLink to="/favorites">Favoriler</NavLink>
            <NavLink to="/profile" className="nav-profile-pill">
              <span>👤</span>
              {currentUser.name.split(" ")[0]}
            </NavLink>

            <button
              type="button"
              className="nav-logout-btn"
              onClick={handleLogout}
            >
              Çıkış
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login" className="nav-login-link">
              Giriş Yap
            </NavLink>

            <NavLink to="/signup" className="nav-signup-link">
              Kayıt Ol
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;