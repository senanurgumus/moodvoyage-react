import { useState } from "react";
import { sendMessageToAi } from "../services/aiChatService";
import { getCurrentUser, getCurrentUserFavorites } from "../utils/authStorage";

function AIChat() {
  const currentUser = getCurrentUser();

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Merhaba! Ben MoodVoyage AI asistanın. Rota, şehir, mood, bütçe, favoriler veya proje hakkında bana her şeyi sorabilirsin."
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    const cleanMessage = input.trim();

    if (cleanMessage === "") {
      return;
    }

    const userMessage = {
      role: "user",
      text: cleanMessage
    };

    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    const favorites = currentUser ? getCurrentUserFavorites() : [];

    const context = {
      currentUser: currentUser
        ? {
            name: currentUser.name,
            email: currentUser.email
          }
        : null,
      favoriteCount: favorites.length,
      favorites: favorites.slice(0, 5).map((plan) => ({
        title: plan.title,
        city: plan.city,
        mood: plan.mood,
        budget: plan.budget,
        duration: plan.duration,
        activities: plan.activities
      }))
    };

    const aiText = await sendMessageToAi({
      message: cleanMessage,
      history: updatedMessages,
      context
    });

    setMessages([
      ...updatedMessages,
      {
        role: "assistant",
        text: aiText
      }
    ]);

    setLoading(false);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <section className="ai-chat-page">
      <div className="section-title">
        <span>MoodVoyage yapay zeka asistanı</span>
        <h2>AI ile konuş</h2>
      </div>

      <div className="ai-chat-layout">
        <div className="ai-chat-info">
          <span className="tag">Ne sorabilirsin?</span>

          <h3>Rotanı birlikte geliştirelim</h3>

          <p>
            Şehir önerisi, mood seçimi, rota düzenleme, düşük bütçeli plan,
            favorilerine göre öneri veya proje hakkında teknik sorular
            sorabilirsin.
          </p>

          <div className="ai-suggestion-list">
            <button
              type="button"
              onClick={() =>
                setInput("İstanbul için sakin ve düşük bütçeli bir rota önerir misin?")
              }
            >
              İstanbul için sakin rota öner
            </button>

            <button
              type="button"
              onClick={() =>
                setInput("Favorilerime göre bana yeni bir şehir önerir misin?")
              }
            >
              Favorilerime göre şehir öner
            </button>

            <button
              type="button"
              onClick={() =>
                setInput("Romantik bir rota için hangi aktiviteleri seçmeliyim?")
              }
            >
              Romantik aktivite öner
            </button>

            <button
              type="button"
              onClick={() =>
                setInput("Bu uygulamayı sunumda nasıl anlatabilirim?")
              }
            >
              Sunum metni hazırla
            </button>
          </div>
        </div>

        <div className="ai-chat-card">
          <div className="ai-messages">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={
                  message.role === "user"
                    ? "ai-message user-message"
                    : "ai-message assistant-message"
                }
              >
                <span>{message.role === "user" ? "Sen" : "MoodVoyage AI"}</span>
                <p>{message.text}</p>
              </div>
            ))}

            {loading && (
              <div className="ai-message assistant-message">
                <span>MoodVoyage AI</span>
                <p>Cevap hazırlanıyor...</p>
              </div>
            )}
          </div>

          <div className="ai-input-area">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="AI asistana mesaj yaz..."
            />

            <button
              type="button"
              className="main-btn"
              onClick={sendMessage}
              disabled={loading}
            >
              {loading ? "Gönderiliyor..." : "Gönder"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AIChat;