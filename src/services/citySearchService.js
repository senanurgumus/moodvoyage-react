export async function searchCityByName(cityName) {
  if (!cityName.trim()) {
    return null;
  }

  const url = new URL("https://geocoding-api.open-meteo.com/v1/search");

  url.searchParams.set("name", cityName);
  url.searchParams.set("count", "1");
  url.searchParams.set("language", "tr");
  url.searchParams.set("format", "json");

  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.error("Şehir arama hatası:", response.status);
      return null;
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      return null;
    }

    const city = data.results[0];

    return {
      name: city.name,
      country: city.country || "Bilinmeyen ülke",
      mood: "Sakin",
      position: [city.latitude, city.longitude],
      theme: "Dinamik şehir keşfi",
      description: `${city.name} için API üzerinden bulunan dinamik şehir konumu.`,
      experiences: [
        "Şehir merkezi keşfi",
        "Yerel mekan önerileri",
        "Aktiviteye göre rota",
        "Harita destekli plan"
      ],
      isDynamic: true
    };
  } catch (error) {
    console.error("Şehir aranamadı:", error);
    return null;
  }
}