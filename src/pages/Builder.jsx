import { useSearchParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { cities } from "../data/cities";

const activityOptions = [
  "☕ Kahve",
  "🎨 Sanat",
  "🌊 Sahil",
  "🍽 Yemek",
  "🛍 Alışveriş",
  "🌿 Doğa",
  "🎵 Müzik",
  "📸 Fotoğraf"
];

function Builder() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const selectedMood = searchParams.get("mood") || "Sakin";
  const selectedCity = searchParams.get("city") || cities[0].name;
  const selectedLat = searchParams.get("lat") || "";
  const selectedLng = searchParams.get("lng") || "";

  const selectedBudget = searchParams.get("budget") || "Düşük";
  const selectedDuration = searchParams.get("duration") || "Yarım Gün";
  const selectedPerson = searchParams.get("person") || "Tek başıma";
  const selectedNotes = searchParams.get("notes") || "";
  const selectedActivitiesParam = searchParams.get("activities") || "";

  const cityNames = cities.map((city) => city.name);

  const finalCityOptions = cityNames.includes(selectedCity)
    ? cityNames
    : [selectedCity, ...cityNames];

  const [city, setCity] = useState(selectedCity);
  const [lat, setLat] = useState(selectedLat);
  const [lng, setLng] = useState(selectedLng);

  const [budget, setBudget] = useState(selectedBudget);
  const [duration, setDuration] = useState(selectedDuration);
  const [person, setPerson] = useState(selectedPerson);
  const [notes, setNotes] = useState(selectedNotes);

  const [activities, setActivities] = useState(() => {
    return selectedActivitiesParam
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item !== "");
  });

  function toggleActivity(activity) {
    if (activities.includes(activity)) {
      setActivities(activities.filter((item) => item !== activity));
    } else {
      setActivities([...activities, activity]);
    }
  }

  function handleCityChange(selectedValue) {
    setCity(selectedValue);

    const selectedStaticCity = cities.find(
      (item) => item.name === selectedValue
    );

    if (selectedStaticCity) {
      setLat(String(selectedStaticCity.position[0]));
      setLng(String(selectedStaticCity.position[1]));
    }
  }

  function createPlan() {
    const selectedStaticCity = cities.find((item) => item.name === city);

    const finalLat = selectedStaticCity
      ? selectedStaticCity.position[0]
      : lat;

    const finalLng = selectedStaticCity
      ? selectedStaticCity.position[1]
      : lng;

    const params = new URLSearchParams({
      mood: selectedMood,
      city,
      budget,
      duration,
      person,
      notes,
      activities: activities.join(","),
      lat: finalLat || "",
      lng: finalLng || ""
    });

    navigate(`/result?${params.toString()}`);
  }

  return (
    <section className="builder-page">
      <div className="section-title">
        <span>
          Seçilen mod: {selectedMood} • Seçilen şehir: {city}
        </span>
        <h2>Sana uygun rotayı oluşturalım</h2>
      </div>

      <form className="plan-form">
        <div className="form-group">
          <label>Şehir</label>

          <select
            value={city}
            onChange={(e) => handleCityChange(e.target.value)}
          >
            {finalCityOptions.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Bütçe</label>

          <select value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="Düşük">Düşük</option>
            <option value="Orta">Orta</option>
            <option value="Yüksek">Yüksek</option>
          </select>
        </div>

        <div className="form-group">
          <label>Süre</label>

          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            <option value="Yarım Gün">Yarım Gün</option>
            <option value="1 Gün">1 Gün</option>
            <option value="Hafta Sonu">Hafta Sonu</option>
          </select>
        </div>

        <div className="form-group">
          <label>Kiminle?</label>

          <select value={person} onChange={(e) => setPerson(e.target.value)}>
            <option value="Tek başıma">Tek başıma</option>
            <option value="Arkadaşımla">Arkadaşımla</option>
            <option value="Sevgilimle">Sevgilimle</option>
            <option value="Ailemle">Ailemle</option>
          </select>
        </div>

        <div className="form-group full">
          <label>Aktivite tercihlerin</label>

          <div className="activity-grid">
            {activityOptions.map((activity) => (
              <button
                key={activity}
                type="button"
                className={
                  activities.includes(activity)
                    ? "activity-chip active"
                    : "activity-chip"
                }
                onClick={() => toggleActivity(activity)}
              >
                {activity}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group full">
          <label>Özel tercihlerin</label>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Örn: Kahve seviyorum, kalabalık yer istemiyorum, sanat galerisi olsun..."
          ></textarea>
        </div>

        <button type="button" className="main-btn" onClick={createPlan}>
          Rotamı Oluştur
        </button>
      </form>
    </section>
  );
}

export default Builder;