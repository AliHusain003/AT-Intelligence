import IconButton from '../Common/IconButton';

// Sidebar-panel collapse icon (when sidebar is expanded)
function CollapseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
      <path d="M16 15l-3-3 3-3" />
    </svg>
  );
}

// Sidebar-panel expand icon (when sidebar is collapsed)
function ExpandIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 3v18" />
      <path d="M13 9l3 3-3 3" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

export default function SidebarHeader({ isCollapsed, onToggle, onNewChat }) {
  return (
    <div className="sidebar-header">
      {/* Brand: icon always visible, name fades on collapse */}
      <div className="brand">
        <div className="brand-icon" aria-label="AT Intelligence">AT</div>
        <span className="brand-name">AT Intelligence</span>
      </div>

      {/* Actions: toggle + new chat */}
      <div className="header-actions">
        <IconButton
          className="sidebar-toggle-btn"
          onClick={onToggle}
          tooltip={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ExpandIcon /> : <CollapseIcon />}
        </IconButton>

        <IconButton
          className="new-chat-btn"
          onClick={onNewChat}
          tooltip="New Chat"
        >
          <PlusIcon />
        </IconButton>
      </div>
    </div>
  );
}
