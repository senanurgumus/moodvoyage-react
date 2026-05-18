import { useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  getCurrentUserFavorites,
  logoutCurrentUser
} from "../utils/authStorage";

function getMostUsed(items) {
  if (!items || items.length === 0) {
    return "Henüz yok";
  }

  const counts = {};

  items.forEach((item) => {
    counts[item] = (counts[item] || 0) + 1;
  });

  let topItem = "Henüz yok";
  let maxCount = 0;

  Object.keys(counts).forEach((item) => {
    if (counts[item] > maxCount) {
      maxCount = counts[item];
      topItem = item;
    }
  });

  return topItem;
}

function Profile() {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("moodvoyageLoggedIn");
  const user = getCurrentUser();
  const favorites = getCurrentUserFavorites();

  const allMoods = favorites.map((plan) => plan.mood);
  const allCities = favorites.map((plan) => plan.city);
  const allActivities = favorites.flatMap((plan) => plan.activities || []);
  const allPlaces = favorites.flatMap((plan) => plan.apiPlaces || []);

  const topMood = getMostUsed(allMoods);
  const topCity = getMostUsed(allCities);
  const topActivity = getMostUsed(allActivities);

  let profileStyle = "Yeni Gezgin";
  let profileComment =
    "Henüz favori planın yok. Birkaç rota oluşturup favorilere eklediğinde MoodVoyage senin keşif tarzını yorumlayacak.";

  if (favorites.length > 0) {
    if (topActivity.includes("☕")) {
      profileStyle = "Kafe Kaşifi";
      profileComment =
        "Sen şehirleri kahve molaları, sakin başlangıçlar ve keyifli duraklarla keşfetmeyi seviyorsun.";
    } else if (topActivity.includes("🎨")) {
      profileStyle = "Sanat Rotacısı";
      profileComment =
        "Sen müze, galeri ve yaratıcı mekanları keşfetmeye yakınsın. Rotalarında ilham veren duraklar öne çıkıyor.";
    } else if (topActivity.includes("🍽")) {
      profileStyle = "Lezzet Gezgini";
      profileComment =
        "Sen şehirleri yemek deneyimleriyle tanımayı seviyorsun. Yerel lezzetler ve restoran durakları senin için önemli.";
    } else if (topActivity.includes("📸")) {
      profileStyle = "Fotoğraf Avcısı";
      profileComment =
        "Sen manzara, sokak detayları ve fotoğraflık noktaları öne çıkaran rotaları seviyorsun.";
    } else if (topMood === "Romantik") {
      profileStyle = "Romantik Gezgin";
      profileComment =
        "Sen manzaralı, özel atmosferli ve yavaş tempolu rotalara yakınsın.";
    } else if (topMood === "Enerjik") {
      profileStyle = "Sosyal Kaşif";
      profileComment =
        "Sen hareketli, sosyal ve enerjisi yüksek şehir planlarını seviyorsun.";
    } else if (topMood === "Doga") {
      profileStyle = "Doğa Kaşifi";
      profileComment =
        "Sen açık hava, parklar ve nefes aldıran duraklarla rota oluşturmayı seviyorsun.";
    } else {
      profileStyle = "MoodVoyage Kaşifi";
      profileComment =
        "Favori planlarına göre şehirleri mood, aktivite ve gerçek mekan önerileriyle keşfetmeyi seviyorsun.";
    }
  }

  function logoutUser() {
    logoutCurrentUser();
    alert("Çıkış yapıldı.");
    navigate("/login");
  }

  if (isLoggedIn !== "true" || !user) {
    return (
      <section className="profile-page">
        <div className="profile-section">
          <h2>Profilini görmek için giriş yapmalısın</h2>

          <p>
            Kişisel profil, favori rotalar ve mood istatistiklerini görmek için
            giriş yap veya hesap oluştur.
          </p>

          <div className="profile-buttons">
            <button
              type="button"
              className="main-btn"
              onClick={() => navigate("/login")}
            >
              Giriş Yap
            </button>

            <button
              type="button"
              className="main-btn"
              onClick={() => navigate("/signup")}
            >
              Kayıt Ol
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="profile-page">
      <div className="profile-hero">
        <div className="profile-avatar">✨</div>

        <div>
          <span className="tag">Kişisel MoodVoyage profilin</span>

          <h1>{user.name}</h1>

          <p>{user.email}</p>

          <button
            type="button"
            className="main-btn logout-btn"
            onClick={logoutUser}
          >
            Çıkış Yap
          </button>
        </div>
      </div>

      <div className="profile-stats">
        <div className="stat-card">
          <span>Kaydedilen Plan</span>
          <h3>{favorites.length}</h3>
        </div>

        <div className="stat-card">
          <span>Favori Mood</span>
          <h3>{topMood}</h3>
        </div>

        <div className="stat-card">
          <span>Favori Şehir</span>
          <h3>{topCity}</h3>
        </div>

        <div className="stat-card">
          <span>Favori Aktivite</span>
          <h3>{topActivity}</h3>
        </div>

        <div className="stat-card">
          <span>Kaydedilen Mekan</span>
          <h3>{allPlaces.length}</h3>
        </div>

        <div className="stat-card">
          <span>Keşif Tarzın</span>
          <h3>{profileStyle}</h3>
        </div>
      </div>

      <div className="profile-section">
        <h2>MoodVoyage yorumun</h2>
        <p>{profileComment}</p>
      </div>

      {allPlaces.length > 0 && (
        <div className="profile-section">
          <h2>Son kaydedilen mekanların</h2>

          <div className="profile-places">
            {allPlaces.slice(0, 6).map((place, index) => (
              <div className="profile-place-card" key={`${place.id}-${index}`}>
                <strong>{place.name}</strong>
                <span>{place.activity}</span>
                <p>{place.category}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default Profile;