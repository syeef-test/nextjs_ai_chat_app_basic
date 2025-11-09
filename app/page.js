"use client";
import { useState } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [streamResponse, setStreamResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);

  const handleChat = async () => {
    setLoading(true);
    setResponse("");
    setStreamResponse("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await res.json();
      setResponse(data.response);
    } catch (error) {
      setResponse("Error: " + error.message);
    }

    setLoading(false);
  };

  const handleStreamChat = async () => {
    setStreaming(true);
    setResponse("");
    setStreamResponse("");

    try {
      const res = await fetch("/api/chat-stream", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const data = JSON.parse(line.slice(6));
            setStreamResponse((prev) => prev + data.content);
          }
        }
      }
    } catch (error) {
      setStreamResponse("Error: " + error.message);
    }

    setStreaming(false);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Next.js + Groq AI Chat</h1>

      <div className={styles.chatBox}>
        <textarea
          className={styles.textarea}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          rows={4}
        />

        <div className={styles.buttons}>
          <button
            onClick={handleChat}
            className={`${styles.button} ${styles.orangeBtn}`}
            disabled={loading || streaming}
          >
            {loading ? "Loading..." : "Send"}
          </button>

          <button
            onClick={handleStreamChat}
            className={`${styles.button} ${styles.greenBtn}`}
            disabled={loading || streaming}
          >
            {streaming ? "Streaming..." : "Stream Chat"}
          </button>
        </div>

        {response && (
          <div className={styles.responseBox}>
            <h3>Response:</h3>
            <p>{response}</p>
          </div>
        )}

        {streamResponse && (
          <div className={styles.responseBox}>
            <h3>Streaming Response:</h3>
            <p>{streamResponse}</p>
          </div>
        )}
      </div>
    </div>
  );
}
