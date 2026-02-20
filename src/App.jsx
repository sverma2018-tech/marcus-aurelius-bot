import React, { useState, useEffect, useRef } from 'react';
import './App.css';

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

  // Mock generator for the demonstration
  const generateMarcusResponse = (userInput) => {
    const input = userInput.toLowerCase();
    
    const stoicReflections = [
      {
        keywords: ['afraid', 'fear', 'anxious', 'future', 'worry'],
        response: "Do not let the future disturb you. You will face it, if you must, with the same weapons of reason which today arm you against the present. Focus on what is within your power now."
      },
      {
        keywords: ['angry', 'anger', 'insult', 'revenge', 'mad'],
        response: "The best revenge is to be unlike him who performed the injury. When a man has done you any wrong, immediately consider with what opinion about good or evil he has done wrong. For when you have seen this, you will pity him."
      },
      {
        keywords: ['time', 'short', 'dying', 'death', 'fleeting'],
        response: "Do not act as if you had ten thousand years to throw away. Death stands at your elbow. Be good for something while you live and it is in your power."
      },
      {
        keywords: ['control', 'power', 'unable', 'cannot'],
        response: "You have power over your mind — not outside events. Realize this, and you will find strength. Why should you be troubled by what is external to your will?"
      },
      {
        keywords: ['people', 'crowd', 'opinion', 'others'],
        response: "I have often wondered how it is that every man loves himself more than all the rest of men, but yet sets less value on his own opinion of himself than on the opinion of others."
      },
      {
        keywords: ['unhappy', 'sad', 'pain', 'suffering'],
        response: "If you are distressed by anything external, the pain is not due to the thing itself, but to your estimate of it; and this you have the power to revoke at any moment."
      }
    ];

    for (const item of stoicReflections) {
      if (item.keywords.some(k => input.includes(k))) {
        return item.response;
      }
    }

    const defaultResponses = [
      "The soul becomes dyed with the color of its thoughts. What thoughts are you entertaining now?",
      "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.",
      "Waste no more time arguing about what a good man should be. Be one.",
      "If it is not right, do not do it; if it is not true, do not say it.",
      "Receive wealth or prosperity without arrogance; and be ready to let it go."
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
