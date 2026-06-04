import Header from '../Header/Header';
import MessageList from './MessageList';
import ChatInput from '../Input/ChatInput';

export default function ChatWindow({ activeChat, loading, onSend, isDarkMode, onToggleTheme, onMobileMenuToggle }) {
  return (
    <section className="chat-window">
      <Header isDarkMode={isDarkMode} onToggleTheme={onToggleTheme} onMobileMenuToggle={onMobileMenuToggle} />
      <MessageList messages={activeChat?.messages ?? []} loading={loading} />
      <ChatInput onSend={onSend} disabled={loading} />
    </section>
  );
}
