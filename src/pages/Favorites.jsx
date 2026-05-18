import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  getCurrentUser,
  getCurrentUserFavorites,
  saveCurrentUserFavorites
} from "../utils/authStorage";

function Favorites() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();

  const [favorites, setFavorites] = useState(() => {
    if (!currentUser) {
      return [];
    }

    return getCurrentUserFavorites();
  });

  function deleteFavorite(id) {
    const updatedFavorites = favorites.filter((plan) => plan.id !== id);

    setFavorites(updatedFavorites);
    saveCurrentUserFavorites(updatedFavorites);
  }

  function clearFavorites() {
    setFavorites([]);
    saveCurrentUserFavorites([]);
  }

  if (!currentUser) {
    return (
      <section className="favorites-page">
        <div className="section-title">
          <span>Kaydedilen rotaların</span>
          <h2>Favori Planların</h2>
        </div>

        <div className="empty-message">
          Favorilerini görmek için giriş yapmalısın.
        </div>

        <div className="favorites-actions">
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
      </section>
    );
  }

  return (
    <section className="favorites-page">
      <div className="section-title">
        <span>{currentUser.name} için kaydedilen rotalar</span>
        <h2>Favori Planların</h2>
      </div>

      {favorites.length > 0 && (
        <div className="favorites-actions">
          <button type="button" className="main-btn" onClick={clearFavorites}>
            Favorileri Temizle
          </button>
        </div>
      )}

      <div className="favorites-grid">
        {favorites.length === 0 ? (
          <div className="empty-message">
            Henüz favori plan eklemedin.
          </div>
        ) : (
          favorites.map((plan) => (
            <div className="favorite-card" key={plan.id}>
              <span>{plan.mood} Mood</span>

              <h3>{plan.title}</h3>

              <p>
                <strong>Şehir:</strong> {plan.city}
              </p>

              <p>
                <strong>Bütçe:</strong> {plan.budget}
              </p>

              <p>
                <strong>Süre:</strong> {plan.duration}
              </p>

              <p>
                <strong>Kiminle:</strong> {plan.person}
              </p>

              {plan.activities && plan.activities.length > 0 && (
                <div className="favorite-section">
                  <h4>Seçilen Aktiviteler</h4>

                  <div className="selected-activities">
                    {plan.activities.map((activity) => (
                      <span key={activity}>{activity}</span>
                    ))}
                  </div>
                </div>
              )}

              {plan.apiPlaces && plan.apiPlaces.length > 0 && (
                <div className="favorite-section">
                  <h4>Kaydedilen Duraklar</h4>

                  <div className="favorite-stops">
                    {plan.apiPlaces.slice(0, 4).map((place, index) => (
                      <div className="favorite-stop" key={place.id}>
                        <strong>
                          {index + 1}. Durak: {place.name}
                        </strong>

                        <span>{place.activity}</span>

                        <p>{place.category}</p>

                        <p>{place.address}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {plan.notes && (
                <div className="favorite-section">
                  <h4>Özel Not</h4>
                  <p>{plan.notes}</p>
                </div>
              )}

              <div className="favorite-card-actions">
  <Link to={`/favorites/${plan.id}`} className="main-btn">
    Detayı Gör
  </Link>

  <button
    type="button"
    className="delete-btn"
    onClick={() => deleteFavorite(plan.id)}
  >
    Planı Sil
  </button>
</div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default Favorites;