import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

const LANG_META = {
  javascript: { label: 'JavaScript', color: '#f7df1e' },
  js:         { label: 'JavaScript', color: '#f7df1e' },
  typescript: { label: 'TypeScript', color: '#3178c6' },
  ts:         { label: 'TypeScript', color: '#3178c6' },
  python:     { label: 'Python',     color: '#3572a5' },
  py:         { label: 'Python',     color: '#3572a5' },
  jsx:        { label: 'JSX',        color: '#61dafb' },
  tsx:        { label: 'TSX',        color: '#3178c6' },
  html:       { label: 'HTML',       color: '#e34c26' },
  css:        { label: 'CSS',        color: '#663399' },
  json:       { label: 'JSON',       color: '#8bc34a' },
  bash:       { label: 'Bash',       color: '#89e051' },
  sh:         { label: 'Shell',      color: '#89e051' },
  shell:      { label: 'Shell',      color: '#89e051' },
  sql:        { label: 'SQL',        color: '#e38c00' },
  rust:       { label: 'Rust',       color: '#dea584' },
  go:         { label: 'Go',         color: '#00add8' },
  java:       { label: 'Java',       color: '#b07219' },
  cpp:        { label: 'C++',        color: '#f34b7d' },
  c:          { label: 'C',          color: '#a8b9cc' },
  csharp:     { label: 'C#',         color: '#178600' },
  cs:         { label: 'C#',         color: '#178600' },
  php:        { label: 'PHP',        color: '#777bb3' },
  ruby:       { label: 'Ruby',       color: '#cc342d' },
  swift:      { label: 'Swift',      color: '#f05138' },
  kotlin:     { label: 'Kotlin',     color: '#a97bff' },
  yaml:       { label: 'YAML',       color: '#cb171e' },
  yml:        { label: 'YAML',       color: '#cb171e' },
  markdown:   { label: 'Markdown',   color: '#083fa1' },
  md:         { label: 'Markdown',   color: '#083fa1' },
};

function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

// Transparent overlay on top of vscDarkPlus so our wrapper bg (#0d1117) shows
const highlighterStyle = {
  margin: 0,
  padding: '18px 20px',
  background: 'transparent',
  fontSize: '0.875rem',
  lineHeight: '1.72',
  minWidth: 'max-content',
};

export default function CodeBlock({ language, value }) {
  const [copied, setCopied] = useState(false);
  const lang = language?.toLowerCase() ?? '';
  const meta = LANG_META[lang] ?? { label: language || 'code', color: '#8b949e' };

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        <span className="code-block-language">
          <span className="lang-dot" style={{ background: meta.color }} />
          {meta.label}
        </span>
        <button className={`code-copy-btn${copied ? ' copied' : ''}`} onClick={handleCopy}>
          {copied ? <><CheckIcon /> Copied!</> : <><CopyIcon /> Copy</>}
        </button>
      </div>

      {/* SyntaxHighlighter provides real token-level coloring */}
      <div className="code-block-body">
        <SyntaxHighlighter
          language={lang || 'text'}
          style={vscDarkPlus}
          customStyle={highlighterStyle}
          codeTagProps={{
            style: {
              fontFamily: "'Cascadia Code', 'Fira Code', 'JetBrains Mono', Consolas, 'Courier New', monospace",
              fontSize: '0.875rem',
            },
          }}
          wrapLongLines={false}
        >
          {value}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}
