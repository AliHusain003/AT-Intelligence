import SidebarHeader from './SidebarHeader';
import ChatList from './ChatList';

export default function Sidebar({
  chats, activeChatId, onSelectChat, onNewChat,
  isCollapsed, onToggle,
  isMobileOpen, onCloseMobile,
}) {
  const handleSelect = id => {
    onSelectChat(id);
    onCloseMobile?.();   // close overlay when a chat is tapped on mobile
  };

  return (
    <>
      {isMobileOpen && (
        <div className="sidebar-backdrop" onClick={onCloseMobile} aria-hidden="true" />
      )}
      <aside className={`sidebar${isCollapsed ? ' collapsed' : ''}${isMobileOpen ? ' mobile-open' : ''}`}>
        <SidebarHeader isCollapsed={isCollapsed} onToggle={onToggle} onNewChat={onNewChat} />
        <ChatList
          chats={chats}
          activeChatId={activeChatId}
          onSelectChat={handleSelect}
          isCollapsed={isCollapsed}
        />
      </aside>
    </>
  );
}
