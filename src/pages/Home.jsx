import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="landing-page">
      <div className="landing-orb orb-one"></div>
      <div className="landing-orb orb-two"></div>
      <div className="landing-orb orb-three"></div>

      <div className="landing-hero">
        <div className="landing-content">
          <span className="landing-badge">Mood tabanlı akıllı rota deneyimi</span>

          <h1>
            Ruh haline göre şehir seç, gerçek mekanlarla kendi rotanı oluştur.
          </h1>

          <p>
            MoodVoyage; mood, şehir, bütçe, süre ve aktivite tercihlerine göre
            kişisel gezi planı oluşturan dinamik bir rota uygulamasıdır.
            Haritadan şehir seçebilir, gerçek mekan önerileri alabilir,
            alternatif duraklarla planını değiştirebilir ve favorilerine
            kaydedebilirsin.
          </p>

          <div className="landing-actions">
            <Link to="/signup" className="main-btn landing-primary">
              Ücretsiz Başla
            </Link>

            <Link to="/login" className="landing-outline-btn">
              Giriş Yap
            </Link>

            <Link to="/mood" className="landing-soft-link">
              Mood Seçerek Keşfet →
            </Link>
          </div>

          <div className="landing-stats">
            <div>
              <strong>🌍</strong>
              <span>Dünyadaki şehirleri ara</span>
            </div>

            <div>
              <strong>📍</strong>
              <span>Gerçek mekan önerileri al</span>
            </div>

            <div>
              <strong>✨</strong>
              <span>Kişisel rota profili oluştur</span>
            </div>
          </div>
        </div>

        <div className="landing-visual">
          <div className="phone-card floating-card">
            <div className="phone-top">
              <span></span>
              <span></span>
              <span></span>
            </div>

            <div className="mini-map">
              <div className="map-line line-one"></div>
              <div className="map-line line-two"></div>
              <div className="pin pin-one">📍</div>
              <div className="pin pin-two">☕</div>
              <div className="pin pin-three">🎨</div>
            </div>

            <div className="route-card">
              <span>1. Durak • 09:30</span>
              <h3>Sanat galerisi keşfi</h3>
              <p>Seçilen mood’a uygun gerçek mekan önerisi.</p>
            </div>

            <div className="route-card small">
              <span>2. Durak • 12:30</span>
              <h3>Kahve molası</h3>
            </div>
          </div>

          <div className="side-chip chip-one">Romantik rota</div>
          <div className="side-chip chip-two">Dinamik şehir</div>
          <div className="side-chip chip-three">Favorilere eklendi</div>
        </div>
      </div>

      <div className="landing-features">
        <div className="feature-card">
          <div className="feature-icon">🧭</div>
          <h3>Mood ile başla</h3>
          <p>
            Sakin, enerjik, romantik, doğa modu veya ilham arayan bir güne göre
            rota önerileri al.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🗺</div>
          <h3>Haritadan şehir seç</h3>
          <p>
            Sabit şehirlerle sınırlı kalma. İstediğin şehri ara, haritada
            işaretle ve planını başlat.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📍</div>
          <h3>Gerçek mekanlar</h3>
          <p>
            Seçtiğin aktivitelere göre API destekli restoran, kafe, sanat,
            sahil ve keşif noktaları önerilir.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⭐</div>
          <h3>Kişisel profil</h3>
          <p>
            Favori mood’unu, en çok seçtiğin şehirleri, aktivitelerini ve
            kaydettiğin mekanları profilinde gör.
          </p>
        </div>
      </div>

      <div className="landing-flow">
        <span className="tag">Nasıl çalışır?</span>

        <h2>3 adımda kişisel rota</h2>

        <div className="flow-grid">
          <div>
            <strong>01</strong>
            <h3>Mood’unu seç</h3>
            <p>Bugünkü ruh halini seçerek rotanın tarzını belirle.</p>
          </div>

          <div>
            <strong>02</strong>
            <h3>Şehir ve aktivite ekle</h3>
            <p>Haritadan şehir seç, kahve, sanat, yemek gibi aktiviteleri ekle.</p>
          </div>

          <div>
            <strong>03</strong>
            <h3>Rotanı kişiselleştir</h3>
            <p>Gerçek mekanları gör, alternatiflerle değiştir ve favorilere kaydet.</p>
          </div>
        </div>
      </div>

      <div className="landing-cta">
        <h2>Bugünkü rotanı mood’una göre oluştur.</h2>

        <p>
          İlk planını oluşturmak için hesap açabilir veya hemen mood seçerek
          keşfe başlayabilirsin.
        </p>

        <div className="landing-actions center">
          <Link to="/signup" className="main-btn">
            Hesap Oluştur
          </Link>

          <Link to="/mood" className="landing-outline-btn">
            Hemen Keşfet
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Home;