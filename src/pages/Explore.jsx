import { useState } from "react";
import { Link } from "react-router-dom";

const routes = [
  {
    id: 1,
    mood: "Sakin",
    city: "İstanbul",
    title: "Boğazda Yavaş Bir Gün",
    desc: "Kahve, sahil yürüyüşü ve gün batımıyla sakin bir gün.",
    budget: "Düşük",
    duration: "Yarım Gün",
    person: "Tek başıma",
    activities: ["☕ Kahve", "🌊 Sahil", "📸 Fotoğraf"],
    gradient: "linear-gradient(135deg, #5f2c82, #f49b7d)"
  },
  {
    id: 2,
    mood: "Enerjik",
    city: "İstanbul",
    title: "Konser ve Sokak Keşfi",
    desc: "Canlı mekanlar, etkinlikler ve hareketli sokaklar.",
    budget: "Orta",
    duration: "1 Gün",
    person: "Arkadaşımla",
    activities: ["🎵 Müzik", "🍽 Yemek", "🛍 Alışveriş"],
    gradient: "linear-gradient(135deg, #001845, #00509d)"
  },
  {
    id: 3,
    mood: "Romantik",
    city: "İzmir",
    title: "Romantik Akşam Rotası",
    desc: "Manzara, akşam yemeği ve sahilde tatlı bir yürüyüş.",
    budget: "Yüksek",
    duration: "Yarım Gün",
    person: "Sevgilimle",
    activities: ["🌊 Sahil", "🍽 Yemek", "📸 Fotoğraf"],
    gradient: "linear-gradient(135deg, #3c096c, #cdb4db)"
  },
  {
    id: 4,
    mood: "Ilham",
    city: "Ankara",
    title: "Sanat ve Kitap Günü",
    desc: "Müze, kitapçı ve sakin bir üretkenlik molası.",
    budget: "Orta",
    duration: "1 Gün",
    person: "Tek başıma",
    activities: ["🎨 Sanat", "☕ Kahve", "📸 Fotoğraf"],
    gradient: "linear-gradient(135deg, #5a189a, #6d597a)"
  },
  {
    id: 5,
    mood: "Doga",
    city: "Antalya",
    title: "Doğada Nefes Molası",
    desc: "Park, yürüyüş, piknik ve açık hava durakları.",
    budget: "Düşük",
    duration: "1 Gün",
    person: "Ailemle",
    activities: ["🌿 Doğa", "🌊 Sahil", "📸 Fotoğraf"],
    gradient: "linear-gradient(135deg, #11998e, #38ef7d)"
  },
  {
    id: 6,
    mood: "Simart",
    city: "Eskişehir",
    title: "Kendini Şımart Günü",
    desc: "Geç kahvaltı, tatlı molası ve keyifli mekanlar.",
    budget: "Yüksek",
    duration: "Yarım Gün",
    person: "Arkadaşımla",
    activities: ["🍽 Yemek", "☕ Kahve", "🛍 Alışveriş"],
    gradient: "linear-gradient(135deg, #ff512f, #dd2476)"
  }
];

const moodOptions = [
  { label: "Tüm Moodlar", value: "all" },
  { label: "Sakin", value: "Sakin" },
  { label: "Enerjik", value: "Enerjik" },
  { label: "Romantik", value: "Romantik" },
  { label: "İlham", value: "Ilham" },
  { label: "Doğa", value: "Doga" },
  { label: "Şımart", value: "Simart" }
];

function normalizeText(text) {
  return text
    .toLocaleLowerCase("tr-TR")
    .replaceAll("ı", "i")
    .replaceAll("ğ", "g")
    .replaceAll("ü", "u")
    .replaceAll("ş", "s")
    .replaceAll("ö", "o")
    .replaceAll("ç", "c");
}

function createRouteUrl(route) {
  const params = new URLSearchParams({
    mood: route.mood,
    city: route.city,
    budget: route.budget,
    duration: route.duration,
    person: route.person,
    activities: route.activities.join(","),
    notes: `${route.title} hazır rota şablonundan oluşturuldu.`
  });

  return `/builder?${params.toString()}`;
}

function Explore() {
  const [searchText, setSearchText] = useState("");
  const [selectedMood, setSelectedMood] = useState("all");

  const filteredRoutes = routes.filter((route) => {
    const searchValue = normalizeText(searchText.trim());

    const routeSearchText = normalizeText(
      `${route.title} ${route.desc} ${route.city} ${route.mood} ${route.budget} ${route.duration} ${route.person} ${route.activities.join(
        " "
      )}`
    );

    const matchesSearch =
      searchValue === "" || routeSearchText.includes(searchValue);

    const matchesMood = selectedMood === "all" || route.mood === selectedMood;

    return matchesSearch && matchesMood;
  });

  function clearFilters() {
    setSearchText("");
    setSelectedMood("all");
  }

  return (
    <section className="explore-page">
      <div className="section-title">
        <span>Hazır rota koleksiyonu</span>
        <h2>Keşfet</h2>
      </div>

      <div className="explore-filters">
        <input
          type="text"
          placeholder="Rota, şehir, aktivite ara..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />

        <select
          value={selectedMood}
          onChange={(e) => setSelectedMood(e.target.value)}
        >
          {moodOptions.map((mood) => (
            <option key={mood.value} value={mood.value}>
              {mood.label}
            </option>
          ))}
        </select>

        {(searchText || selectedMood !== "all") && (
          <button
            type="button"
            className="explore-clear-btn"
            onClick={clearFilters}
          >
            Filtreleri Temizle
          </button>
        )}
      </div>

      <div className="explore-result-info">
        <span>
          {filteredRoutes.length} rota bulundu
          {selectedMood !== "all" && ` • ${selectedMood} mood`}
          {searchText && ` • "${searchText}" araması`}
        </span>
      </div>

      {filteredRoutes.length === 0 ? (
        <div className="empty-message">
          Bu filtrelere uygun rota bulunamadı. Farklı bir mood veya arama
          deneyebilirsin.
        </div>
      ) : (
        <div className="route-grid">
          {filteredRoutes.map((route) => (
            <div className="route-card-big" key={route.id}>
              <div
                className="route-image"
                style={{ background: route.gradient }}
              >
                <span className="route-mood-badge">{route.mood}</span>
              </div>

              <div className="route-content">
                <span>
                  {route.mood} · {route.city}
                </span>

                <h3>{route.title}</h3>

                <p>{route.desc}</p>

                <div className="route-meta">
                  <span>{route.budget} bütçe</span>
                  <span>{route.duration}</span>
                  <span>{route.person}</span>
                </div>

                <div className="selected-activities">
                  {route.activities.map((activity) => (
                    <span key={activity}>{activity}</span>
                  ))}
                </div>

                <Link to={createRouteUrl(route)} className="main-btn route-btn">
                  Bu Rotayı Kullan
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Explore;