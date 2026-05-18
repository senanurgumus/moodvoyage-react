import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  getUsers,
  normalizeEmail,
  setCurrentUserEmail
} from "../utils/authStorage";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function loginUser(event) {
    event.preventDefault();

    setMessage("");
    setMessageType("");

    const cleanEmail = normalizeEmail(email);
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setMessage("Lütfen e-posta ve şifre alanlarını doldur.");
      setMessageType("error");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setMessage("Lütfen geçerli bir e-posta adresi gir.");
      setMessageType("error");
      return;
    }

    const users = getUsers();

    const foundUser = users.find(
      (user) => user.email === cleanEmail && user.password === cleanPassword
    );

    if (!foundUser) {
      setMessage("E-posta veya şifre hatalı.");
      setMessageType("error");
      return;
    }

    setCurrentUserEmail(foundUser.email);
    localStorage.setItem("moodvoyageLoggedIn", "true");

    setMessage("Giriş başarılı! Profiline yönlendiriliyorsun.");
    setMessageType("success");

    setTimeout(() => {
      navigate("/profile");
    }, 700);
  }

  return (
    <section className="auth-page">
      <div className="auth-layout">
        <div className="auth-info">
          <span className="tag">Tekrar hoş geldin</span>

          <h1>MoodVoyage hesabına giriş yap</h1>

          <p>
            Favori rotalarını, kaydettiğin gerçek mekanları ve kişisel keşif
            tarzını tek bir profilden yönet.
          </p>

          <div className="auth-highlights">
            <div>
              <strong>✨ Kişisel profil</strong>
              <span>Mood ve aktivite analizlerini gör.</span>
            </div>

            <div>
              <strong>📍 Kayıtlı duraklar</strong>
              <span>Favori mekanlarını daha sonra tekrar incele.</span>
            </div>

            <div>
              <strong>🗺 Dinamik rotalar</strong>
              <span>Haritadan seçtiğin şehirlerle plan oluşturmaya devam et.</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <span className="tag">Giriş</span>

          <h2>Giriş Yap</h2>

          <p>
            Profilini, favorilerini ve kişisel keşif tarzını görmek için giriş
            yap.
          </p>

          <form className="auth-form" onSubmit={loginUser}>
            <div className="auth-field">
              <label>E-posta</label>
              <input
                type="email"
                placeholder="ornek@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="auth-field">
              <label>Şifre</label>
              <input
                type="password"
                placeholder="Şifreni gir"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {message && (
              <div className={`auth-message ${messageType}`}>{message}</div>
            )}

            <button type="submit" className="main-btn auth-submit">
              Giriş Yap
            </button>

            <p className="auth-link">
              Hesabın yok mu? <Link to="/signup">Kayıt ol</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Login;