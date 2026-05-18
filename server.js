import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import process from "node:process";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/ai-chat", async (req, res) => {
  try {
    const { message, history = [], context = {} } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        message: "GEMINI_API_KEY .env dosyasında bulunamadı."
      });
    }

    if (!message || message.trim() === "") {
      return res.status(400).json({
        message: "Mesaj boş olamaz."
      });
    }

    const historyText = history
      .slice(-8)
      .map(
        (item) =>
          `${item.role === "user" ? "Kullanıcı" : "Asistan"}: ${item.text}`
      )
      .join("\n");

    const prompt = `
Sen MoodVoyage uygulamasının yapay zeka gezi asistanısın.

MoodVoyage:
- Kullanıcının ruh haline göre rota oluşturur.
- Şehir, bütçe, süre, kişi tipi ve aktivitelere göre gezi planı önerir.
- Harita üzerinden şehir aramayı destekler.
- Gerçek mekan önerileriyle rota oluşturur.
- Favoriler ve profil analizleriyle kişiselleştirilmiş deneyim sunar.

Kurallar:
- Türkçe cevap ver.
- Kısa, sıcak, anlaşılır ve yardımcı ol.
- Kullanıcı gezi, şehir, rota, mood, bütçe, aktivite, uygulama kullanımı veya teknik proje soruları sorabilir.
- Kesin hava durumu, fiyat, rezervasyon gibi güncel bilgileri uydurma.
- Hava durumu sorulursa, hava durumu API'si bağlanırsa net bilgi verilebileceğini belirt.
- Gerektiğinde önerileri maddeler halinde ver.

Mevcut bağlam:
${JSON.stringify(context, null, 2)}

Son konuşma:
${historyText || "Henüz konuşma yok."}

Kullanıcı mesajı:
${message}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    res.json({
      text: response.text
    });
  } catch (error) {
    console.error("Gemini chat hatası:", error);

    res.status(500).json({
      message: "AI asistan cevabı oluşturulamadı."
    });
  }
});

app.listen(PORT, () => {
  console.log(`AI server http://localhost:${PORT} üzerinde çalışıyor`);
});