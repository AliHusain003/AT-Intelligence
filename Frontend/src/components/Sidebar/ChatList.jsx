import ChatItem from './ChatItem';

export default function ChatList({ chats, activeChatId, onSelectChat, isCollapsed }) {
  return (
    <nav className="chat-list">
      {!isCollapsed && <div className="chat-list-label">Conversations</div>}
      {chats.map(chat => (
        <ChatItem
          key={chat.id}
          chat={chat}
          isActive={chat.id === activeChatId}
          isCollapsed={isCollapsed}
          onClick={() => onSelectChat(chat.id)}
        />
      ))}
    </nav>
  );
}
