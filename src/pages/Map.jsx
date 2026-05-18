import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { cities } from "../data/cities";
import { searchCityByName } from "../services/citySearchService";
import { getCurrentUser } from "../utils/authStorage";

function MapCenterUpdater({ selectedCity }) {
  const map = useMap();

  map.setView(selectedCity.position, selectedCity.isDynamic ? 11 : 3);

  return null;
}

function getDynamicCitiesKey() {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return "moodvoyageDynamicCities_guest";
  }

  return `moodvoyageDynamicCities_${currentUser.email}`;
}

function getStoredDynamicCities() {
  return JSON.parse(localStorage.getItem(getDynamicCitiesKey())) || [];
}

function saveDynamicCities(citiesToSave) {
  localStorage.setItem(getDynamicCitiesKey(), JSON.stringify(citiesToSave));
}

function Map() {
  const [searchParams] = useSearchParams();

  const moodFromUrl = searchParams.get("mood") || "all";

  const [searchText, setSearchText] = useState("");
  const [citySearchText, setCitySearchText] = useState("");
  const [selectedMood, setSelectedMood] = useState(moodFromUrl);
  const [selectedCity, setSelectedCity] = useState(cities[0]);
  const [dynamicCities, setDynamicCities] = useState(getStoredDynamicCities);
  const [citySearchLoading, setCitySearchLoading] = useState(false);
  const [citySearchError, setCitySearchError] = useState("");

  function getPlanMood(city) {
    if (selectedMood === "all") {
      return city.mood || "Sakin";
    }

    return selectedMood;
  }

  async function handleCitySearch() {
    setCitySearchError("");

    if (!citySearchText.trim()) {
      setCitySearchError("Lütfen bir şehir adı yaz.");
      return;
    }

    setCitySearchLoading(true);

    const foundCity = await searchCityByName(citySearchText);

    setCitySearchLoading(false);

    if (!foundCity) {
      setCitySearchError("Şehir bulunamadı. Farklı bir şehir adı dene.");
      return;
    }

    setSelectedCity(foundCity);
    setCitySearchText("");

    setDynamicCities((prevCities) => {
      const alreadyExists = prevCities.some(
        (city) =>
          city.name.toLowerCase() === foundCity.name.toLowerCase() &&
          city.country.toLowerCase() === foundCity.country.toLowerCase()
      );

      if (alreadyExists) {
        return prevCities;
      }

      const updatedCities = [foundCity, ...prevCities].slice(0, 12);

      saveDynamicCities(updatedCities);

      return updatedCities;
    });
  }

  function selectDynamicCity(city) {
    setSelectedCity(city);
  }

  function clearDynamicCities() {
    setDynamicCities([]);
    localStorage.removeItem(getDynamicCitiesKey());
  }

  const allCities = [...dynamicCities, ...cities];

  const filteredCities = allCities.filter((city) => {
    const searchValue = searchText.toLowerCase();

    const matchesSearch =
      city.name.toLowerCase().includes(searchValue) ||
      city.country.toLowerCase().includes(searchValue) ||
      city.theme.toLowerCase().includes(searchValue);

    const matchesMood =
      selectedMood === "all" || city.mood === selectedMood || city.isDynamic;

    return matchesSearch && matchesMood;
  });

  return (
    <section className="map-page">
      <div className="section-title">
        <span>Dünya üzerinden keşfet</span>
        <h2>Mood Map</h2>
      </div>

      <div className="map-layout">
        <aside className="map-panel">
          <span className="tag">Akıllı harita filtresi</span>

          <h3>Şehrini seç</h3>

          <p>
            Ruh haline göre şehirleri filtrele veya dünyadaki herhangi bir şehir
            adını yazıp dinamik olarak haritada bul.
          </p>

          <div className="map-controls">
            <input
              type="text"
              placeholder="Haritadaki şehirleri filtrele..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />

            <select
              value={selectedMood}
              onChange={(e) => setSelectedMood(e.target.value)}
            >
              <option value="all">Tüm Moodlar</option>
              <option value="Sakin">Sakin</option>
              <option value="Enerjik">Enerjik</option>
              <option value="Romantik">Romantik</option>
              <option value="Ilham">İlham</option>
              <option value="Doga">Doğa</option>
              <option value="Simart">Şımart</option>
            </select>
          </div>

          <div className="city-search-box">
            <h4>Herhangi bir şehir ara</h4>

            <div className="city-search-row">
              <input
                type="text"
                placeholder="Örn: New York, Seoul, Mardin..."
                value={citySearchText}
                onChange={(e) => setCitySearchText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleCitySearch();
                  }
                }}
              />

              <button
                type="button"
                className="main-btn city-search-btn"
                onClick={handleCitySearch}
              >
                Ara
              </button>
            </div>

            {citySearchLoading && (
              <p className="city-search-info">Şehir aranıyor...</p>
            )}

            {citySearchError && (
              <p className="city-search-error">{citySearchError}</p>
            )}
          </div>

          {dynamicCities.length > 0 && (
            <div className="recent-cities-box">
              <div className="recent-cities-header">
                <h4>Son keşiflerin</h4>

                <button type="button" onClick={clearDynamicCities}>
                  Temizle
                </button>
              </div>

              <div className="recent-cities-list">
                {dynamicCities.map((city) => (
                  <button
                    key={`${city.name}-${city.country}`}
                    type="button"
                    className={
                      selectedCity.name === city.name &&
                      selectedCity.country === city.country
                        ? "recent-city active"
                        : "recent-city"
                    }
                    onClick={() => selectDynamicCity(city)}
                  >
                    <strong>{city.name}</strong>
                    <span>{city.country}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="selected-city-card">
            <span>{selectedCity.country}</span>

            <h3>{selectedCity.name}</h3>

            <p>{selectedCity.description}</p>

            <div className="city-tags">
              <span>
                {selectedMood === "all" ? selectedCity.mood : selectedMood}
              </span>
              <span>{selectedCity.theme}</span>
              {selectedCity.isDynamic && <span>Dinamik şehir</span>}
            </div>

            <h4>Önerilen deneyimler</h4>

            <ul>
              {selectedCity.experiences.map((experience) => (
                <li key={experience}>{experience}</li>
              ))}
            </ul>

            <Link
              to={`/builder?mood=${getPlanMood(selectedCity)}&city=${
                selectedCity.name
              }&lat=${selectedCity.position[0]}&lng=${
                selectedCity.position[1]
              }`}
              className="main-btn map-panel-btn"
            >
              Bu şehirde plan oluştur
            </Link>
          </div>
        </aside>

        <div className="map-wrapper">
          <MapContainer
            center={selectedCity.position}
            zoom={selectedCity.isDynamic ? 11 : 3}
            scrollWheelZoom={true}
            className="leaflet-map"
          >
            <MapCenterUpdater selectedCity={selectedCity} />

            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {filteredCities.map((city) => (
              <Marker
                key={`${city.name}-${city.country}`}
                position={city.position}
                eventHandlers={{
                  click: () => {
                    setSelectedCity(city);
                  }
                }}
              >
                <Popup>
                  <div className="map-popup">
                    <h3>{city.name}</h3>

                    <p>{city.country}</p>

                    <p>
                      <strong>Mood:</strong>{" "}
                      {selectedMood === "all" ? city.mood : selectedMood}
                    </p>

                    {city.isDynamic && <p>Dinamik keşif şehri</p>}

                    <p>{city.description}</p>

                    <Link
                      to={`/builder?mood=${getPlanMood(city)}&city=${
                        city.name
                      }&lat=${city.position[0]}&lng=${city.position[1]}`}
                      className="popup-btn"
                    >
                      Bu şehirde plan oluştur
                    </Link>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}

export default Map;