import { useState } from "react";
import { Link } from "react-router-dom";

const moods = [
  {
    mood: "Sakin",
    icon: "🌙",
    title: "Sakin",
    text: "Huzurlu, yavaş tempolu ve kalabalıktan uzak bir gün.",
    activities: ["☕ Kahve", "🌿 Doğa", "📸 Fotoğraf"],
    cities: ["İstanbul", "Eskişehir", "Amsterdam"],
    suggestion:
      "Sakin modda kalabalıktan uzak, yürüyüş ve kahve molaları içeren rotalar daha iyi çalışır."
  },
  {
    mood: "Enerjik",
    icon: "⚡",
    title: "Enerjik",
    text: "Hareketli, sosyal ve keşif dolu bir gün istiyorum.",
    activities: ["🎵 Müzik", "🛍 Alışveriş", "🍽 Yemek"],
    cities: ["Tokyo", "New York", "Berlin"],
    suggestion:
      "Enerjik modda tempolu şehir merkezleri, canlı mekanlar ve sosyal duraklar öne çıkar."
  },
  {
    mood: "Romantik",
    icon: "💘",
    title: "Romantik",
    text: "Manzaralı, özel ve unutulmaz bir plan arıyorum.",
    activities: ["☕ Kahve", "🌊 Sahil", "🍽 Yemek", "📸 Fotoğraf"],
    cities: ["Paris", "Roma", "İstanbul"],
    suggestion:
      "Romantik modda manzaralı noktalar, sakin restoranlar ve fotoğraflık duraklar iyi sonuç verir."
  },
  {
    mood: "Ilham",
    icon: "🎨",
    title: "İlham Arayan",
    text: "Sanat, kitap, kahve ve yaratıcı duraklar olsun.",
    activities: ["🎨 Sanat", "☕ Kahve", "📸 Fotoğraf"],
    cities: ["Roma", "Paris", "Berlin"],
    suggestion:
      "İlham modunda müzeler, galeriler, tasarım noktaları ve yaratıcı kafeler plana dahil edilir."
  },
  {
    mood: "Doga",
    icon: "🌿",
    title: "Doğa Modu",
    text: "Açık hava, yürüyüş ve nefes alabileceğim rotalar.",
    activities: ["🌿 Doğa", "🌊 Sahil", "📸 Fotoğraf"],
    cities: ["Antalya", "Bali", "Cape Town"],
    suggestion:
      "Doğa modunda parklar, sahil hatları, manzara noktaları ve açık hava molaları öne çıkar."
  },
  {
    mood: "Simart",
    icon: "✨",
    title: "Kendimi Şımart",
    text: "Güzel yemek, keyifli mekanlar ve tatlı kaçamaklar.",
    activities: ["🍽 Yemek", "☕ Kahve", "🛍 Alışveriş"],
    cities: ["Paris", "New York", "Dubai"],
    suggestion:
      "Şımart modunda restoran, tatlı, alışveriş ve keyifli mola odaklı bir rota daha uygun olur."
  }
];

function Mood() {
  const [selectedMood, setSelectedMood] = useState(moods[0]);

  const activitiesParam = selectedMood.activities.join(",");

  return (
    <section className="mood-page">
      <div className="section-title">
        <span>Önce modunu seç</span>
        <h2>Bugün hangi ruh halindesin?</h2>
      </div>

      <div className="mood-grid">
        {moods.map((item) => (
          <button
            key={item.mood}
            type="button"
            className={
              selectedMood.mood === item.mood
                ? "mood-card mood-card-active"
                : "mood-card"
            }
            onClick={() => setSelectedMood(item)}
          >
            <div className="mood-icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </button>
        ))}
      </div>

      <div className="mood-preview-card">
        <div className="mood-preview-main">
          <span className="tag">Seçilen mood</span>

          <h2>
            {selectedMood.icon} {selectedMood.title}
          </h2>

          <p>{selectedMood.suggestion}</p>

          <div className="mood-preview-section">
            <h4>Önerilen aktiviteler</h4>

            <div className="selected-activities">
              {selectedMood.activities.map((activity) => (
                <span key={activity}>{activity}</span>
              ))}
            </div>
          </div>

          <div className="mood-preview-section">
            <h4>Bu mood için iyi şehirler</h4>

            <div className="mood-city-list">
              {selectedMood.cities.map((city) => (
                <span key={city}>{city}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="mood-preview-actions">
          <Link
            to={`/map?mood=${selectedMood.mood}`}
            className="main-btn"
          >
            Haritadan Şehir Seç
          </Link>

          <Link
            to={`/builder?mood=${selectedMood.mood}&city=${selectedMood.cities[0]}&activities=${activitiesParam}`}
            className="main-btn secondary-btn"
          >
            Hızlı Plan Oluştur
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Mood;