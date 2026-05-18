const categoryMap = {
  "☕ Kahve": {
    category: "13032",
    query: "coffee cafe",
    fallbackQuery: "coffee cafe bakery espresso"
  },
  "🍽 Yemek": {
    category: "13065",
    query: "restaurant food",
    fallbackQuery: "restaurant cafe food"
  },
  "🎨 Sanat": {
    category: "10027",
    query: "museum art gallery",
    fallbackQuery: "museum gallery art exhibition"
  },
  "🌿 Doğa": {
    category: "16032",
    query: "park garden nature",
    fallbackQuery: "park garden outdoor"
  },
  "🛍 Alışveriş": {
    category: "17000",
    query: "shopping store mall",
    fallbackQuery: "shopping mall store market"
  },
  "🎵 Müzik": {
    category: "10032",
    query: "music concert live music",
    fallbackQuery: "music bar concert venue"
  },
  "📸 Fotoğraf": {
    category: "16000",
    query: "landmark viewpoint attraction",
    fallbackQuery: "landmark attraction viewpoint"
  },
  "🌊 Sahil": {
    category: "16000",
    query: "waterfront beach seaside",
    fallbackQuery: "waterfront river beach park"
  }
};

function normalizePlaces(data, activity) {
  const results = data.results || data.places || [];

  return results.map((place) => ({
    id: place.fsq_place_id || place.fsq_id || place.id,
    name: place.name,
    category:
      place.categories?.[0]?.name ||
      place.primary_category?.name ||
      "Mekan",
    address:
      place.location?.formatted_address ||
      place.location?.address ||
      place.address ||
      "Adres bilgisi yok",
    latitude:
      place.latitude ||
      place.geocodes?.main?.latitude ||
      place.location?.latitude,
    longitude:
      place.longitude ||
      place.geocodes?.main?.longitude ||
      place.location?.longitude,
    activity
  }));
}

async function searchPlaces({ cityData, activity, query, category, limit }) {
  const url = new URL("/api/places/search", window.location.origin);

  url.searchParams.set("ll", cityData.position.join(","));
  url.searchParams.set("query", query);
  url.searchParams.set("limit", limit);
  url.searchParams.set("radius", "20000");

  if (category) {
    url.searchParams.set("categories", category);
  }

  console.log(`${activity} için arama:`, url.toString());

  const response = await fetch(url);

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Places API error status:", response.status);
    console.error("Places API error body:", errorText);
    return [];
  }

  const data = await response.json();
  return normalizePlaces(data, activity);
}

export async function fetchPlacesByActivity({ cityData, activity, limit = 2 }) {
  if (!cityData) {
    console.error("cityData yok.");
    return [];
  }

  const activityConfig = categoryMap[activity] || {
    category: "16000",
    query: "attraction",
    fallbackQuery: "popular places"
  };

  try {
    let places = await searchPlaces({
      cityData,
      activity,
      query: activityConfig.query,
      category: activityConfig.category,
      limit
    });

    if (places.length > 0) {
      return places;
    }

    places = await searchPlaces({
      cityData,
      activity,
      query: activityConfig.query,
      category: "",
      limit
    });

    if (places.length > 0) {
      return places;
    }

    places = await searchPlaces({
      cityData,
      activity,
      query: activityConfig.fallbackQuery,
      category: "",
      limit
    });

    return places;
  } catch (error) {
    console.error("Mekanlar alınamadı:", error);
    return [];
  }
}