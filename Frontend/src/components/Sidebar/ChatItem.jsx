function ChatIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function ChatItem({ chat, isActive, isCollapsed, onClick }) {
  return (
    <div
      className={`chat-item${isActive ? ' active' : ''}`}
      onClick={onClick}
      role="button"
      tabIndex={0}
      title={isCollapsed ? chat.title : undefined}
      data-tooltip={isCollapsed ? chat.title : undefined}
      onKeyDown={e => e.key === 'Enter' && onClick()}
    >
      <ChatIcon />
      <span className="chat-title">{chat.title}</span>
    </div>
  );
}
