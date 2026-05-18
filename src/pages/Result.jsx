import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { getCityByName } from "../data/cities";
import { generatePlan } from "../utils/planGenerator";
import { fetchPlacesByActivity } from "../services/placesService";
import {
  getCurrentUser,
  getCurrentUserFavorites,
  saveCurrentUserFavorites
} from "../utils/authStorage";

function shuffleArray(array) {
  const copiedArray = [...array];

  for (let i = copiedArray.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copiedArray[i], copiedArray[randomIndex]] = [
      copiedArray[randomIndex],
      copiedArray[i]
    ];
  }

  return copiedArray;
}

function Result() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [apiPlaces, setApiPlaces] = useState([]);
  const [placesLoading, setPlacesLoading] = useState(false);
  const [regenerateCount, setRegenerateCount] = useState(0);
  const [showAlternatives, setShowAlternatives] = useState(false);

  const mood = searchParams.get("mood") || "Sakin";
  const city = searchParams.get("city") || "İstanbul";
  const budget = searchParams.get("budget") || "Orta";
  const duration = searchParams.get("duration") || "1 Gün";
  const person = searchParams.get("person") || "Tek başıma";
  const notes = searchParams.get("notes") || "";
  const activitiesParam = searchParams.get("activities") || "";
  const latParam = searchParams.get("lat");
  const lngParam = searchParams.get("lng");

  const selectedActivities = useMemo(() => {
    return activitiesParam
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");
  }, [activitiesParam]);

  const cityData = useMemo(() => {
    const staticCityData = getCityByName(city);

    if (staticCityData) {
      return staticCityData;
    }

    if (latParam && lngParam) {
      return {
        name: city,
        country: "Dinamik şehir",
        mood,
        position: [Number(latParam), Number(lngParam)],
        theme: "Dinamik şehir keşfi",
        description: `${city} için harita aramasıyla bulunan dinamik rota.`,
        experiences: [
          "Yerel mekan önerileri",
          "Aktiviteye göre rota",
          "API destekli mekan keşfi",
          "Harita üzerinde rota"
        ],
        isDynamic: true
      };
    }

    return null;
  }, [city, latParam, lngParam, mood]);

  const selectedPlan = useMemo(() => {
    return generatePlan({
      cityData,
      mood,
      budget,
      duration,
      person,
      selectedActivities
    });
  }, [cityData, mood, budget, duration, person, selectedActivities]);

  useEffect(() => {
    let isActive = true;

    async function loadPlaces() {
      if (!cityData || selectedActivities.length === 0) {
        setApiPlaces([]);
        setPlacesLoading(false);
        return;
      }

      setPlacesLoading(true);
      setApiPlaces([]);
      setShowAlternatives(false);

      try {
        const requests = selectedActivities.slice(0, 4).map((activity) =>
          fetchPlacesByActivity({
            cityData,
            activity,
            limit: 5
          })
        );

        const results = await Promise.all(requests);
        const allPlaces = results.flat();

        const uniquePlaces = allPlaces.filter(
          (place, index, self) =>
            index === self.findIndex((item) => item.id === place.id)
        );

        const shuffledPlaces = shuffleArray(uniquePlaces);

        if (isActive) {
          setApiPlaces(shuffledPlaces.slice(0, 10));
        }
      } catch (error) {
        console.error("Result mekan yükleme hatası:", error);

        if (isActive) {
          setApiPlaces([]);
        }
      } finally {
        if (isActive) {
          setPlacesLoading(false);
        }
      }
    }

    loadPlaces();

    return () => {
      isActive = false;
    };
  }, [cityData, selectedActivities, regenerateCount]);

  const showLoading = placesLoading && apiPlaces.length === 0;

  function regeneratePlan() {
    setRegenerateCount((prevCount) => prevCount + 1);
  }

  function isInfoCard(item) {
    return (
      item.time === "Ekstra" ||
      item.time === "Bütçe Notu" ||
      item.time === "Özel" ||
      item.time === "2. Gün"
    );
  }

  const enhancedPlanData = selectedPlan.reduce(
    (acc, item) => {
      const infoCard = isInfoCard(item);

      if (infoCard) {
        acc.plan.push({
          ...item,
          stopNumber: null
        });

        return acc;
      }

      const nextStopNumber = acc.stopCounter + 1;
      const place = apiPlaces[nextStopNumber - 1];

      if (!place) {
        acc.plan.push({
          ...item,
          stopNumber: nextStopNumber
        });
      } else {
        acc.plan.push({
          ...item,
          stopNumber: nextStopNumber,
          title: place.name,
          desc: `${item.desc} ${place.activity} için önerilen mekan: ${place.name}. Kategori: ${place.category}. Adres: ${place.address}.`
        });
      }

      return {
        ...acc,
        stopCounter: nextStopNumber
      };
    },
    {
      plan: [],
      stopCounter: 0
    }
  );

  const enhancedPlan = enhancedPlanData.plan;

  const plannedStopCount = enhancedPlan.filter((item) => item.stopNumber).length;
  const plannedPlaces = apiPlaces.slice(0, plannedStopCount);
  const alternativePlaces = apiPlaces.slice(plannedStopCount);

  const placesWithCoordinates = plannedPlaces.filter(
    (place) => place.latitude && place.longitude
  );

  function replaceStopWithAlternative(stopIndex, alternativeIndex) {
    const alternativeGlobalIndex = plannedStopCount + alternativeIndex;

    setApiPlaces((oldPlaces) => {
      const updatedPlaces = [...oldPlaces];

      const selectedStop = updatedPlaces[stopIndex];
      const selectedAlternative = updatedPlaces[alternativeGlobalIndex];

      if (!selectedStop || !selectedAlternative) {
        return oldPlaces;
      }

      updatedPlaces[stopIndex] = selectedAlternative;
      updatedPlaces[alternativeGlobalIndex] = selectedStop;

      return updatedPlaces;
    });
  }

  function saveFavorite() {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      alert("Favorilere eklemek için giriş yapmalısın.");
      navigate("/login");
      return;
    }

    const oldFavorites = getCurrentUserFavorites();

    const newId =
      oldFavorites.length > 0
        ? Math.max(...oldFavorites.map((plan) => plan.id)) + 1
        : 1;

    const favoritePlan = {
      id: newId,
      userEmail: currentUser.email,
      mood,
      city,
      budget,
      duration,
      person,
      notes,
      activities: selectedActivities,
      apiPlaces,
      title: `${mood} ${city} Rotası`
    };

    const updatedFavorites = [...oldFavorites, favoritePlan];

    saveCurrentUserFavorites(updatedFavorites);

    alert("Plan favorilere eklendi!");
    navigate("/favorites");
  }

  return (
    <section className="result-page">
      <div className="result-hero">
        <span className="tag">Sana özel rota hazır</span>

        <h1>
          Bugün {mood} Bir {city} Günü
        </h1>

        <p>
          {city} için {mood.toLowerCase()} ruh haline uygun,{" "}
          {budget.toLowerCase()} bütçeli ve {duration.toLowerCase()} sürecek
          özel bir rota hazırladık. Bu plan {person.toLowerCase()} keşfetmen
          için tasarlandı.
          {selectedActivities.length > 0 &&
            ` Ayrıca ${selectedActivities.join(
              ", "
            )} tercihlerini de plana dahil ettik.`}
        </p>
      </div>

      {cityData && (
        <div className="result-map-card">
          <div className="result-map-header">
            <div>
              <span className="tag">Rota haritası</span>
              <h2>{city} üzerindeki önerilen mekanlar</h2>
            </div>

            <p>
              Plana giren mekanlar haritada işaretlenir. Marker’a tıklayarak
              mekan adı, aktivite tipi ve kategori bilgisini görebilirsin.
            </p>
          </div>

          <div className="result-map-wrapper">
            <MapContainer
              key={`${cityData.name}-${cityData.position[0]}-${cityData.position[1]}-${regenerateCount}`}
              center={cityData.position}
              zoom={12}
              scrollWheelZoom={false}
              className="result-leaflet-map"
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={cityData.position}>
                <Popup>
                  <strong>{city}</strong>
                  <br />
                  Başlangıç şehir merkezi
                </Popup>
              </Marker>

              {placesWithCoordinates.map((place, index) => (
                <Marker
                  key={`${place.id}-${index}`}
                  position={[place.latitude, place.longitude]}
                >
                  <Popup>
                    <strong>
                      {index + 1}. Durak: {place.name}
                    </strong>
                    <br />
                    {place.activity}
                    <br />
                    {place.category}
                    <br />
                    {place.address}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>

          {showLoading && (
            <p className="result-map-note">Mekanlar haritaya ekleniyor...</p>
          )}

          {!showLoading && placesWithCoordinates.length === 0 && (
            <p className="result-map-note">
              Henüz haritada gösterilecek koordinatlı mekan gelmedi.
            </p>
          )}
        </div>
      )}

      <div className="result-layout">
        <div className="timeline">
          {showLoading && (
            <div className="time-card">
              <span>API</span>
              <h3>Gerçek mekanlar aranıyor...</h3>
              <p>
                Seçtiğin şehir ve aktivitelere göre Foursquare üzerinden mekan
                önerileri çekiliyor.
              </p>
            </div>
          )}

          {enhancedPlan.map((item, index) => (
            <div
              className="time-card"
              key={`${item.time}-${item.title}-${index}`}
            >
              <span>
  {item.stopNumber ? `${item.stopNumber}. Durak` : item.time}
</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}

          {alternativePlaces.length > 0 && (
            <div className="time-card alternatives-card timeline-alternatives">
              <button
                type="button"
                className="alternatives-toggle"
                onClick={() => setShowAlternatives(!showAlternatives)}
              >
                <div>
                  <span>Alternatif Mekanlar</span>
                  <strong>
                    {alternativePlaces.length} öneri mevcut · Durak değiştirmek
                    için aç
                  </strong>
                </div>

                <span className="alternatives-arrow">
  {showAlternatives ? "−" : "+"}
</span>
              </button>

              {!showAlternatives && (
                <p className="alternatives-preview-text">
                  Mevcut rotadaki duraklardan birini değiştirmek istersen
                  alternatif mekanları buradan açabilirsin.
                </p>
              )}

              {showAlternatives && (
                <div className="api-places-list alternatives-list">
                  {alternativePlaces.map((place, alternativeIndex) => (
                    <div className="api-place-item" key={place.id}>
                      <strong>{place.name}</strong>
                      <span>{place.activity}</span>
                      <p>{place.category}</p>
                      <p>{place.address}</p>

                      <div className="replace-actions">
                        {plannedPlaces.map((plannedPlace, stopIndex) => (
                          <button
                            key={plannedPlace.id}
                            type="button"
                            className="replace-btn"
                            onClick={() =>
                              replaceStopWithAlternative(
                                stopIndex,
                                alternativeIndex
                              )
                            }
                          >
                            {stopIndex + 1}. durakla değiştir
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <aside className="result-side">
          <div className="summary-card">
            <h3>Plan Özeti</h3>

            <p>
              <strong>Şehir:</strong> {city}
            </p>

            <p>
              <strong>Mod:</strong> {mood}
            </p>

            <p>
              <strong>Bütçe:</strong> {budget}
            </p>

            <p>
              <strong>Süre:</strong> {duration}
            </p>

            <p>
              <strong>Kiminle:</strong> {person}
            </p>
          </div>

          {cityData && (
            <div className="summary-card">
              <h3>Şehir Teması</h3>
              <p>{cityData.theme}</p>
              <p>{cityData.description}</p>
            </div>
          )}

          <div className="summary-card">
            <h3>Seçilen Aktiviteler</h3>

            {selectedActivities.length === 0 ? (
              <p>Aktivite tercihi seçilmedi.</p>
            ) : (
              <div className="selected-activities">
                {selectedActivities.map((activity) => (
                  <span key={activity}>{activity}</span>
                ))}
              </div>
            )}
          </div>

          <div className="summary-card">
            <h3>API Mekan Önerileri</h3>

            {showLoading ? (
              <p>Mekanlar yükleniyor...</p>
            ) : plannedPlaces.length === 0 ? (
              <p>
                Henüz gerçek mekan önerisi gelmedi. Farklı aktivite seçmeyi
                deneyebilirsin.
              </p>
            ) : (
              <div className="api-places-list">
                {plannedPlaces.map((place, index) => (
                  <div className="api-place-item" key={place.id}>
                    <strong>
                      {index + 1}. Durak: {place.name}
                    </strong>
                    <span>{place.activity}</span>
                    <p>{place.category}</p>
                    <p>{place.address}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {notes && (
            <div className="summary-card">
              <h3>Özel Notun</h3>
              <p>{notes}</p>
            </div>
          )}

          <div className="summary-card">
            <h3>Mini Mood Board</h3>

            <div className="mood-board">
              {selectedActivities.length > 0 ? (
                selectedActivities.slice(0, 4).map((activity) => (
                  <span key={activity}>{activity.split(" ")[0]}</span>
                ))
              ) : (
                <>
                  <span>☕</span>
                  <span>🎨</span>
                  <span>🌊</span>
                  <span>🌙</span>
                </>
              )}
            </div>
          </div>

          <button
            type="button"
            className="main-btn regenerate-btn"
            onClick={regeneratePlan}
            disabled={placesLoading}
          >
            {placesLoading ? "Plan Yenileniyor..." : "Planı Yeniden Oluştur"}
          </button>

          <button type="button" className="main-btn" onClick={saveFavorite}>
            Favorilere Ekle
          </button>

          <button
            type="button"
            className="main-btn secondary-btn"
            onClick={() => navigate("/map")}
          >
            Haritadan Yeni Plan Oluştur
          </button>
        </aside>
      </div>
    </section>
  );
}

export default Result;