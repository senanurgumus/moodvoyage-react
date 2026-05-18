import { Link, useNavigate, useParams } from "react-router-dom";
import { getCurrentUser, getCurrentUserFavorites } from "../utils/authStorage";

function FavoriteDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const currentUser = getCurrentUser();
  const favorites = getCurrentUserFavorites();

  const favoritePlan = favorites.find((plan) => String(plan.id) === String(id));

  if (!currentUser) {
    return (
      <section className="favorites-page">
        <div className="section-title">
          <span>Favori detayları</span>
          <h2>Giriş gerekli</h2>
        </div>

        <div className="empty-message">
          Favori plan detaylarını görmek için giriş yapmalısın.
        </div>

        <button
          type="button"
          className="main-btn"
          onClick={() => navigate("/login")}
        >
          Giriş Yap
        </button>
      </section>
    );
  }

  if (!favoritePlan) {
    return (
      <section className="favorites-page">
        <div className="section-title">
          <span>Favori detayları</span>
          <h2>Plan bulunamadı</h2>
        </div>

        <div className="empty-message">
          Bu favori plan bulunamadı veya başka bir kullanıcıya ait olabilir.
        </div>

        <button
          type="button"
          className="main-btn"
          onClick={() => navigate("/favorites")}
        >
          Favorilere Dön
        </button>
      </section>
    );
  }

  const plannedPlaces = favoritePlan.apiPlaces || [];
  const activities = favoritePlan.activities || [];

  return (
    <section className="favorite-detail-page">
      <div className="favorite-detail-hero">
        <span className="tag">Favori rota detayı</span>

        <h1>{favoritePlan.title}</h1>

        <p>
          {favoritePlan.city} için {favoritePlan.mood?.toLowerCase()} mood’una
          uygun, {favoritePlan.budget?.toLowerCase()} bütçeli ve{" "}
          {favoritePlan.duration?.toLowerCase()} sürecek kaydedilmiş rota.
        </p>

        <div className="favorite-detail-actions">
          <Link to="/favorites" className="main-btn">
            Favorilere Dön
          </Link>

          <Link
            to={`/builder?mood=${favoritePlan.mood}&city=${favoritePlan.city}&budget=${favoritePlan.budget}&duration=${favoritePlan.duration}&person=${favoritePlan.person}&activities=${activities.join(
              ","
            )}&notes=${favoritePlan.notes || ""}`}
            className="main-btn secondary-btn"
          >
            Bu Plandan Yeni Rota Oluştur
          </Link>
        </div>
      </div>

      <div className="favorite-detail-layout">
        <div className="favorite-detail-main">
          <div className="summary-card">
            <h3>Kaydedilen Duraklar</h3>

            {plannedPlaces.length === 0 ? (
              <p>Bu favori planda kayıtlı mekan bulunmuyor.</p>
            ) : (
              <div className="favorite-detail-stops">
                {plannedPlaces.map((place, index) => (
                  <div className="favorite-detail-stop" key={place.id}>
                    <span>{index + 1}. Durak</span>

                    <h3>{place.name}</h3>

                    <p>
                      <strong>Aktivite:</strong> {place.activity}
                    </p>

                    <p>
                      <strong>Kategori:</strong> {place.category}
                    </p>

                    <p>
                      <strong>Adres:</strong> {place.address}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {favoritePlan.notes && (
            <div className="summary-card">
              <h3>Özel Not</h3>
              <p>{favoritePlan.notes}</p>
            </div>
          )}
        </div>

        <aside className="favorite-detail-side">
          <div className="summary-card">
            <h3>Plan Özeti</h3>

            <p>
              <strong>Şehir:</strong> {favoritePlan.city}
            </p>

            <p>
              <strong>Mod:</strong> {favoritePlan.mood}
            </p>

            <p>
              <strong>Bütçe:</strong> {favoritePlan.budget}
            </p>

            <p>
              <strong>Süre:</strong> {favoritePlan.duration}
            </p>

            <p>
              <strong>Kiminle:</strong> {favoritePlan.person}
            </p>
          </div>

          <div className="summary-card">
            <h3>Seçilen Aktiviteler</h3>

            {activities.length === 0 ? (
              <p>Aktivite seçimi bulunmuyor.</p>
            ) : (
              <div className="selected-activities">
                {activities.map((activity) => (
                  <span key={activity}>{activity}</span>
                ))}
              </div>
            )}
          </div>

          <div className="summary-card">
            <h3>Kayıt Bilgisi</h3>
            <p>
              <strong>Kullanıcı:</strong> {currentUser.email}
            </p>
            <p>
              <strong>Durak Sayısı:</strong> {plannedPlaces.length}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default FavoriteDetail;