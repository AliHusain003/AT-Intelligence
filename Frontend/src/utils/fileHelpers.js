export function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function getFileIcon(filename) {
  const ext = filename.split('.').pop()?.toLowerCase();
  const map = {
    pdf: '📄', doc: '📝', docx: '📝', txt: '📃',
    csv: '📊', xlsx: '📊', xls: '📊',
    jpg: '🖼️', jpeg: '🖼️', png: '🖼️', gif: '🖼️', webp: '🖼️', svg: '🖼️',
    mp4: '🎥', mov: '🎥', avi: '🎥', mkv: '🎥',
    mp3: '🎵', wav: '🎵', ogg: '🎵',
    zip: '📦', rar: '📦', tar: '📦', gz: '📦',
    js: '📜', ts: '📜', jsx: '📜', tsx: '📜',
    py: '🐍', rb: '💎', go: '🔵', rs: '🦀',
    json: '📋', yaml: '📋', yml: '📋', xml: '📋',
    html: '🌐', css: '🎨', md: '📖',
    sh: '⚡', bash: '⚡', sql: '🗄️',
  };
  return map[ext] ?? '📎';
}

export const ACCEPTED_FILE_TYPES =
  '.pdf,.doc,.docx,.txt,.csv,.xlsx,.xls,.jpg,.jpeg,.png,.gif,.webp,.svg,.js,.ts,.jsx,.tsx,.py,.json,.yaml,.yml,.xml,.html,.css,.md,.sh,.sql';
