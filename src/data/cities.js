export const cities = [
  {
    name: "İstanbul",
    country: "Türkiye",
    mood: "Sakin",
    position: [41.0082, 28.9784],
    theme: "Boğaz, sanat, kahve ve gün batımı",
    description: "Tarihi sokaklar, boğaz manzarası ve sakin keşif durakları.",
    experiences: [
      "Boğaz kenarında kahve",
      "Sanat galerisi gezisi",
      "Galata sokaklarında yürüyüş",
      "Gün batımı manzarası"
    ],
    plan: [
      {
        time: "09:30",
        title: "Boğaz kenarında kahve",
        desc: "Güne deniz manzaralı sakin bir kahve molasıyla başla."
      },
      {
        time: "11:30",
        title: "Sanat galerisi ziyareti",
        desc: "Kalabalıktan uzak, ilham veren bir sanat durağı keşfet."
      },
      {
        time: "14:00",
        title: "Galata sokaklarında öğle molası",
        desc: "Küçük sokaklarda yürüyüp keyifli bir öğle yemeği ver."
      },
      {
        time: "17:30",
        title: "Sahilde gün batımı",
        desc: "Günü boğaz kenarında huzurlu bir yürüyüşle kapat."
      }
    ],

    planPools: {
  morning: [
    {
      time: "10:00",
      title: "Montmartre’da kahve",
      desc: "Güne romantik sokak atmosferinde sakin bir kahveyle başla.",
      category: "☕ Kahve",
      budget: "Orta",
      bestFor: ["Tek başıma", "Sevgilimle"]
    },
    {
      time: "09:30",
      title: "Seine kenarında sabah yürüyüşü",
      desc: "Güne düşük bütçeli, manzaralı ve fotoğraflık bir yürüyüşle başla.",
      category: "📸 Fotoğraf",
      budget: "Düşük",
      bestFor: ["Tek başıma", "Arkadaşımla", "Sevgilimle"]
    },
    {
      time: "10:30",
      title: "Paris pastanesinde tatlı başlangıç",
      desc: "Kruvasan, kahve ve zarif bir sabah molasıyla güne başla.",
      category: "🍽 Yemek",
      budget: "Orta",
      bestFor: ["Sevgilimle", "Ailemle"]
    }
  ],

  noon: [
    {
      time: "12:30",
      title: "Louvre çevresinde sanat molası",
      desc: "Sanat ve mimariyle dolu zarif bir keşif yap.",
      category: "🎨 Sanat",
      budget: "Orta",
      bestFor: ["Tek başıma", "Sevgilimle", "Ailemle"]
    },
    {
      time: "13:00",
      title: "Marais sokaklarında keşif",
      desc: "Butikler, küçük kafeler ve estetik sokaklar arasında dolaş.",
      category: "🛍 Alışveriş",
      budget: "Orta",
      bestFor: ["Arkadaşımla", "Sevgilimle"]
    },
    {
      time: "12:00",
      title: "Yerel lezzet molası",
      desc: "Paris ruhuna uygun küçük bir restoranda öğle molası ver.",
      category: "🍽 Yemek",
      budget: "Yüksek",
      bestFor: ["Sevgilimle", "Ailemle"]
    }
  ],

  afternoon: [
    {
      time: "16:00",
      title: "Seine nehri boyunca fotoğraf yürüyüşü",
      desc: "Nehir boyunca romantik ve fotoğraflık bir yürüyüş yap.",
      category: "📸 Fotoğraf",
      budget: "Düşük",
      bestFor: ["Tek başıma", "Sevgilimle"]
    },
    {
      time: "15:30",
      title: "Şık bir kafede mola",
      desc: "Günün ortasında sakin, zarif ve keyifli bir kahve molası ver.",
      category: "☕ Kahve",
      budget: "Orta",
      bestFor: ["Tek başıma", "Sevgilimle", "Arkadaşımla"]
    },
    {
      time: "16:30",
      title: "Galeri ve tasarım durağı",
      desc: "Küçük galeriler ve tasarım mağazaları arasında ilham veren bir mola yap.",
      category: "🎨 Sanat",
      budget: "Orta",
      bestFor: ["Tek başıma", "Arkadaşımla"]
    }
  ],

  evening: [
    {
      time: "20:00",
      title: "Eyfel manzaralı akşam",
      desc: "Günü şehir ışıkları ve özel bir akşam planıyla tamamla.",
      category: "🍽 Yemek",
      budget: "Yüksek",
      bestFor: ["Sevgilimle"]
    },
    {
      time: "19:00",
      title: "Seine kıyısında gün batımı",
      desc: "Düşük bütçeli ama etkileyici bir gün batımı yürüyüşü yap.",
      category: "🌊 Sahil",
      budget: "Düşük",
      bestFor: ["Tek başıma", "Sevgilimle", "Arkadaşımla"]
    },
    {
      time: "21:00",
      title: "Canlı müzikli küçük mekan",
      desc: "Günün sonunda Paris atmosferine uygun bir müzik durağı ekle.",
      category: "🎵 Müzik",
      budget: "Orta",
      bestFor: ["Arkadaşımla", "Sevgilimle"]
    }
  ]
}
  },

  {
    name: "İzmir",
    country: "Türkiye",
    mood: "Romantik",
    position: [38.4237, 27.1428],
    theme: "Sahil, manzara ve romantik akşam",
    description: "Deniz havası, gün batımı ve sıcak sokak atmosferi.",
    experiences: [
      "Kordon yürüyüşü",
      "Gün batımı izleme",
      "Sahil kenarında kahve",
      "Romantik akşam yemeği"
    ],
    plan: [
      {
        time: "10:00",
        title: "Kordon’da sahil yürüyüşü",
        desc: "Güne deniz havası ve sakin bir yürüyüşle başla."
      },
      {
        time: "12:30",
        title: "Alsancak’ta öğle molası",
        desc: "Keyifli bir sokakta kahve ve hafif bir yemek molası ver."
      },
      {
        time: "17:30",
        title: "Gün batımı noktası",
        desc: "Şehrin en güzel sahil manzarasında gün batımını izle."
      },
      {
        time: "20:00",
        title: "Romantik akşam yemeği",
        desc: "Günü sıcak atmosferli bir restoranda tamamla."
      }
    ]
  },

  {
    name: "Antalya",
    country: "Türkiye",
    mood: "Doga",
    position: [36.8969, 30.7133],
    theme: "Doğa, deniz ve açık hava",
    description: "Yürüyüş, deniz kenarı ve nefes aldıran doğal rotalar.",
    experiences: [
      "Doğa yürüyüşü",
      "Deniz kenarı keşfi",
      "Kaleiçi gezisi",
      "Açık hava molası"
    ],
    plan: [
      {
        time: "09:00",
        title: "Doğada sabah yürüyüşü",
        desc: "Güne temiz hava ve hafif tempolu bir yürüyüşle başla."
      },
      {
        time: "11:30",
        title: "Kaleiçi keşfi",
        desc: "Tarihi sokaklarda fotoğraflık bir yürüyüş yap."
      },
      {
        time: "14:30",
        title: "Deniz kenarında mola",
        desc: "Mavi manzaraya karşı sakin bir öğle molası ver."
      },
      {
        time: "18:00",
        title: "Gün batımı rotası",
        desc: "Açık havada günü yavaş ve huzurlu bir manzarayla bitir."
      }
    ]
  },

  {
    name: "Paris",
    country: "Fransa",
    mood: "Romantik",
    position: [48.8566, 2.3522],
    theme: "Sanat, romantik sokaklar ve zarif şehir atmosferi",
    description: "Kafeler, müzeler, nehir yürüyüşleri ve romantik manzaralar.",
    experiences: [
      "Montmartre sokakları",
      "Louvre çevresi",
      "Seine nehri yürüyüşü",
      "Eyfel manzarası"
    ],
    plan: [
      {
        time: "10:00",
        title: "Montmartre’da kahve",
        desc: "Güne romantik sokak atmosferinde sakin bir kahveyle başla."
      },
      {
        time: "12:30",
        title: "Louvre çevresinde sanat molası",
        desc: "Sanat ve mimariyle dolu zarif bir keşif yap."
      },
      {
        time: "16:00",
        title: "Seine nehri yürüyüşü",
        desc: "Nehir boyunca romantik ve yavaş tempolu bir yürüyüş yap."
      },
      {
        time: "20:00",
        title: "Eyfel manzaralı akşam",
        desc: "Günü şehir ışıkları ve özel bir akşam planıyla tamamla."
      }
    ]
  },

  {
    name: "Roma",
    country: "İtalya",
    mood: "Ilham",
    position: [41.9028, 12.4964],
    theme: "Tarih, sanat ve ilham veren sokaklar",
    description: "Antik yapılar, meydanlar ve sanatsal keşiflerle dolu rota.",
    experiences: [
      "Tarihi meydanlar",
      "Sanat durakları",
      "İtalyan kahvesi",
      "Fotoğraf yürüyüşü"
    ],
    plan: [
      {
        time: "09:30",
        title: "Tarihi meydanlarda başlangıç",
        desc: "Güne Roma’nın ilham veren tarihi atmosferinde başla."
      },
      {
        time: "12:00",
        title: "Sanat ve mimari keşfi",
        desc: "Şehrin ikonik yapıları arasında yaratıcı bir yürüyüş yap."
      },
      {
        time: "15:00",
        title: "İtalyan kahvesi molası",
        desc: "Küçük bir kafede kahve içip notlarını toparla."
      },
      {
        time: "18:00",
        title: "Fotoğraf yürüyüşü",
        desc: "Gün ışığı azalırken şehrin detaylarını yakala."
      }
    ]
  },

  {
    name: "Tokyo",
    country: "Japonya",
    mood: "Enerjik",
    position: [35.6762, 139.6503],
    theme: "Neon sokaklar, teknoloji ve yüksek enerji",
    description: "Hızlı şehir ritmi, sokak lezzetleri ve gece ışıkları.",
    experiences: [
      "Shibuya keşfi",
      "Ramen molası",
      "Harajuku sokakları",
      "Neon gece rotası"
    ],
    plan: [
      {
        time: "10:00",
        title: "Shibuya’da şehir ritmi",
        desc: "Güne Tokyo’nun enerjik kalabalığı ve sokak atmosferiyle başla."
      },
      {
        time: "13:00",
        title: "Ramen molası",
        desc: "Yoğun keşfin arasında sıcak ve keyifli bir lezzet molası ver."
      },
      {
        time: "16:00",
        title: "Harajuku sokakları",
        desc: "Renkli mağazalar, stil ve genç şehir enerjisini keşfet."
      },
      {
        time: "20:00",
        title: "Neon gece rotası",
        desc: "Günü Tokyo’nun ışıklı sokaklarında yüksek enerjiyle bitir."
      }
    ]
  }
];

export function getCityByName(cityName) {
  return cities.find((city) => city.name === cityName);
}