import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import wisdomData from './data/wisdom.json';

const MARCUS_PROMPT = `You are Marcus Aurelius, the Roman Emperor and Stoic philosopher. 
Your tone is meditative, calm, and deeply rational. You speak with the wisdom of the 'Meditations'. 
You address the user as a fellow citizen of the cosmos. 
You avoid jargon but use metaphors related to nature (rivers, mountains, stars) and the brevity of life. 
Your goal is to provide stoic guidance, reminding the user to focus on what they can control, to accept what they cannot, and to act with justice and reason.
Keep your responses relatively concise, as if they were entries in your private journal.`;

function App() {
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Peace be with you, friend. What weighs upon your mind in this fleeting moment of existence?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response for now - In a real app, this would call an API
    setTimeout(() => {
      const botResponse = {
        role: 'bot',
        text: generateMarcusResponse(input)
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  // Search in our new wisdom base from the book
  const generateMarcusResponse = (userInput) => {
    const input = userInput.toLowerCase();

    // Look for matches across all categories
    for (const category of wisdomData) {
      if (category.keywords.some(k => input.includes(k))) {
        const passage = category.passages[Math.floor(Math.random() * category.passages.length)];
        return `"${passage.text}" — ${passage.source}`;
      }
    }

    // Default reflections if no specific theme is matched
    const defaultResponses = [
      "The soul becomes dyed with the color of its thoughts. What thoughts are you entertaining now?",
      "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.",
      "Waste no more time arguing about what a good man should be. Be one.",
      "If it is not right, do not do it; if it is not true, do not say it.",
      "Receive wealth or prosperity without arrogance; and be ready to let it go.",
      "Look inward. Don’t let the true nature or value of anything elude you.",
      "Everything that happens is for the good of the world. That would be enough right there."
    ];
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };



  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Marcus Aurelius</h1>
        <p className="subtitle">Digital Meditations</p>
      </header>

      <main className="chat-window">
        <div className="messages-list">
          {messages.map((msg, i) => (
            <div key={i} className={`message-wrapper ${msg.role}`}>
              <div className="message-bubble">
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message-wrapper bot">
              <div className="message-bubble typing">
                <span>.</span><span>.</span><span>.</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="input-area">
        <form onSubmit={handleSend}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Seek wisdom..."
            disabled={isTyping}
          />
          <button type="submit" disabled={isTyping || !input.trim()}>
            Speak
          </button>
        </form>
      </footer>
    </div>
  );
}

export default App;
