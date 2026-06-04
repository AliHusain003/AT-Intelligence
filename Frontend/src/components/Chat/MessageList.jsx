import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

function WelcomeScreen() {
  return (
    <div className="welcome-screen">
      <div className="welcome-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </div>
      <h1>How can I help you today?</h1>
      <p>Start a conversation with AT Intelligence</p>
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="message-wrapper assistant">
      <div className="avatar">AT</div>
      <div className="message-bubble typing">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  );
}

export default function MessageList({ messages, loading }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <main className="chat-box">
      {messages.length === 0 && <WelcomeScreen />}

      {messages.map((msg, i) => (
        <MessageBubble key={i} message={msg} />
      ))}

      {loading && <TypingIndicator />}
      <div ref={endRef} />
    </main>
  );
}
