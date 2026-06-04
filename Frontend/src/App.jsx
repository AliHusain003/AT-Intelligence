import { useState } from 'react';
import './index.css';

import { useChats }   from './hooks/useChats';
import { useSidebar } from './hooks/useSidebar';

import Sidebar    from './components/Sidebar/Sidebar';
import ChatWindow from './components/Chat/ChatWindow';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const { chats, activeChatId, setActiveChatId, activeChat, loading, createNewChat, sendMessage } = useChats();
  const { isCollapsed, toggle, isMobileOpen, toggleMobile, closeMobile } = useSidebar();

  return (
    <div className={`main-container ${isDarkMode ? 'dark' : 'light'}`}>
      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={setActiveChatId}
        onNewChat={createNewChat}
        isCollapsed={isCollapsed}
        onToggle={toggle}
        isMobileOpen={isMobileOpen}
        onCloseMobile={closeMobile}
      />
      <ChatWindow
        activeChat={activeChat}
        loading={loading}
        onSend={sendMessage}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(v => !v)}
        onMobileMenuToggle={toggleMobile}
      />
    </div>
  );
}
