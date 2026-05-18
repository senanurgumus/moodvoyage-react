const fallbackPool = {
  morning: [
    {
      time: "09:30",
      title: "Sakin başlangıç",
      desc: "Güne hafif tempolu bir yürüyüş ve kahve molasıyla başla.",
      category: "☕ Kahve",
      budget: "Düşük",
      bestFor: ["Tek başıma", "Arkadaşımla", "Sevgilimle", "Ailemle"]
    }
  ],
  noon: [
    {
      time: "12:30",
      title: "Şehir keşfi",
      desc: "Bulunduğun bölgedeki sokakları, meydanları ve küçük durakları keşfet.",
      category: "📸 Fotoğraf",
      budget: "Düşük",
      bestFor: ["Tek başıma", "Arkadaşımla", "Sevgilimle", "Ailemle"]
    }
  ],
  afternoon: [
    {
      time: "15:30",
      title: "Keyifli mola",
      desc: "Günün ortasında kısa bir yemek, tatlı veya kahve molası ver.",
      category: "🍽 Yemek",
      budget: "Orta",
      bestFor: ["Tek başıma", "Arkadaşımla", "Sevgilimle", "Ailemle"]
    }
  ],
  evening: [
    {
      time: "18:30",
      title: "Günü kapatma rotası",
      desc: "Günü manzaralı bir yürüyüş veya sakin bir akşam planıyla tamamla.",
      category: "🌊 Sahil",
      budget: "Düşük",
      bestFor: ["Tek başıma", "Arkadaşımla", "Sevgilimle", "Ailemle"]
    }
  ]
};

function getPool(cityData) {
  return cityData?.planPools || fallbackPool;
}

function scoreIdea(idea, selectedActivities, budget, person) {
  let score = 0;

  if (selectedActivities.includes(idea.category)) {
    score += 4;
  }

  if (idea.budget === budget) {
    score += 2;
  }

  if (idea.bestFor?.includes(person)) {
    score += 2;
  }

  return score;
}

function pickBestIdea(ideas, selectedActivities, budget, person, usedTitles) {
  const availableIdeas = ideas.filter((idea) => !usedTitles.includes(idea.title));
  const finalIdeas = availableIdeas.length > 0 ? availableIdeas : ideas;

  const sortedIdeas = [...finalIdeas].sort((a, b) => {
    const scoreA = scoreIdea(a, selectedActivities, budget, person);
    const scoreB = scoreIdea(b, selectedActivities, budget, person);

    return scoreB - scoreA;
  });

  return sortedIdeas[0];
}

export function generatePlan({
  cityData,
  mood,
  budget,
  duration,
  person,
  selectedActivities
}) {
  const pool = getPool(cityData);

  const usedTitles = [];

  const slots =
    duration === "Yarım Gün"
      ? ["morning", "noon"]
      : duration === "Hafta Sonu"
      ? ["morning", "noon", "afternoon", "evening", "secondDay"]
      : ["morning", "noon", "afternoon", "evening"];

  const plan = slots.map((slot) => {
    if (slot === "secondDay") {
      return {
        time: "2. Gün",
        title: "Yeni bir mahalle keşfi",
        desc: "İkinci gün için daha serbest, rahat tempolu ve keşif odaklı bir rota ekledik."
      };
    }

    const ideas = pool[slot] || fallbackPool[slot];

    const selectedIdea = pickBestIdea(
      ideas,
      selectedActivities,
      budget,
      person,
      usedTitles
    );

    usedTitles.push(selectedIdea.title);

    return {
      time: selectedIdea.time,
      title: selectedIdea.title,
      desc: selectedIdea.desc
    };
  });

  if (selectedActivities.length > 0) {
    plan.push({
      time: "Ekstra",
      title: "Kişisel aktivite molası",
      desc: `${selectedActivities.join(", ")} tercihlerini destekleyen ekstra bir durak ekledik.`
    });
  }

  if (mood === "Romantik" && person === "Sevgilimle") {
    plan.push({
      time: "Özel",
      title: "Romantik kapanış",
      desc: "Günü manzaralı, sakin ve özel hissettiren bir akşam durağıyla tamamlayabilirsin."
    });
  }

  if (budget === "Düşük") {
    plan.push({
      time: "Bütçe Notu",
      title: "Düşük bütçeli alternatif",
      desc: "Bu rota için ücretsiz yürüyüş alanları, açık hava durakları ve ekonomik molalar önceliklendirildi."
    });
  }

  return plan;
}