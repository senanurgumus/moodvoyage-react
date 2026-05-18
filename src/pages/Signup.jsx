import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  getUsers,
  saveUsers,
  normalizeEmail,
  setCurrentUserEmail
} from "../utils/authStorage";

function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function signupUser(event) {
    event.preventDefault();

    setMessage("");
    setMessageType("");

    const cleanName = name.trim();
    const cleanEmail = normalizeEmail(email);
    const cleanPassword = password.trim();

    if (!cleanName || !cleanEmail || !cleanPassword) {
      setMessage("Lütfen tüm alanları doldur.");
      setMessageType("error");
      return;
    }

    if (cleanName.length < 2) {
      setMessage("Ad Soyad en az 2 karakter olmalı.");
      setMessageType("error");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setMessage("Lütfen geçerli bir e-posta adresi gir.");
      setMessageType("error");
      return;
    }

    if (cleanPassword.length < 6) {
      setMessage("Şifre en az 6 karakter olmalı.");
      setMessageType("error");
      return;
    }

    const users = getUsers();

    const userExists = users.some((user) => user.email === cleanEmail);

    if (userExists) {
      setMessage("Bu e-posta ile zaten bir hesap var. Giriş yapabilirsin.");
      setMessageType("error");
      return;
    }

    const newUser = {
      id: Date.now(),
      name: cleanName,
      email: cleanEmail,
      password: cleanPassword,
      createdAt: new Date().toISOString()
    };

    const updatedUsers = [...users, newUser];

    saveUsers(updatedUsers);
    setCurrentUserEmail(cleanEmail);
    localStorage.setItem("moodvoyageLoggedIn", "true");

    setMessage("Kayıt başarılı! Profiline yönlendiriliyorsun.");
    setMessageType("success");

    setTimeout(() => {
      navigate("/profile");
    }, 700);
  }

  return (
    <section className="auth-page">
      <div className="auth-layout">
        <div className="auth-info">
          <span className="tag">MoodVoyage hesabı</span>

          <h1>Kendi keşif profilini oluştur</h1>

          <p>
            Mood’una, aktivitelerine ve favori şehirlerine göre kişisel gezi
            tarzını kaydet. Gerçek mekanlarla oluşturduğun rotalara daha sonra
            tekrar ulaş.
          </p>

          <div className="auth-highlights">
            <div>
              <strong>🧭 Akıllı rota</strong>
              <span>Şehir, mood ve aktiviteye göre plan oluştur.</span>
            </div>

            <div>
              <strong>⭐ Favoriler</strong>
              <span>Beğendiğin rotaları duraklarıyla birlikte kaydet.</span>
            </div>

            <div>
              <strong>📊 Profil analizi</strong>
              <span>En sevdiğin mood, şehir ve aktiviteleri gör.</span>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <span className="tag">Yeni hesap</span>

          <h2>Kayıt Ol</h2>

          <p>
            Kişisel profilini ve favori rotalarını kaydetmek için hesap oluştur.
          </p>

          <form className="auth-form" onSubmit={signupUser}>
            <div className="auth-field">
              <label>Ad Soyad</label>
              <input
                type="text"
                placeholder="Adını yaz"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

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
                placeholder="En az 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {message && (
              <div className={`auth-message ${messageType}`}>{message}</div>
            )}

            <button type="submit" className="main-btn auth-submit">
              Kayıt Ol
            </button>

            <p className="auth-link">
              Zaten hesabın var mı? <Link to="/login">Giriş yap</Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Signup;