export async function sendMessageToAi({ message, history = [], context = {} }) {
  try {
    const response = await fetch("http://localhost:3001/api/ai-chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message,
        history,
        context
      })
    });

    if (!response.ok) {
      throw new Error("AI cevabı alınamadı.");
    }

    const data = await response.json();
    return data.text;
  } catch (error) {
    console.error("AI chat servis hatası:", error);
    return "Şu an AI asistan cevabı alınamadı. Server çalışıyor mu kontrol et.";
  }
}