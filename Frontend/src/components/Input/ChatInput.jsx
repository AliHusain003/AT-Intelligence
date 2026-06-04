import { useState, useRef, useCallback } from 'react';
import AttachmentMenu from './AttachmentMenu';
import VoiceRecorder from './VoiceRecorder';
import { useFileUpload } from '../../hooks/useFileUpload';

function SendIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6"  y1="6" x2="18" y2="18" />
    </svg>
  );
}

export default function ChatInput({ onSend, disabled }) {
  const [input, setInput]           = useState('');
  const { files, addFiles, removeFile, clearFiles } = useFileUpload();
  const inputRef                    = useRef(null);

  const canSend = (input.trim().length > 0 || files.length > 0) && !disabled;

  const autoResize = useCallback(el => {
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  const handleChange = e => {
    setInput(e.target.value);
    autoResize(e.target);
  };

  const handleSend = () => {
    if (!canSend) return;
    onSend(input.trim(), files);
    setInput('');
    clearFiles();
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Append transcript from voice input to existing text
  const handleTranscript = text => {
    setInput(prev => (prev ? `${prev} ${text}` : text));
    inputRef.current?.focus();
    setTimeout(() => autoResize(inputRef.current), 0);
  };

  return (
    <footer className="chat-footer">
      {/* File chips — shown above input bar */}
      {files.length > 0 && (
        <div className="file-chips">
          {files.map(f => (
            <div key={f.id} className="file-chip">
              <span className="file-chip-icon">{f.icon}</span>
              <span className="file-chip-name" title={f.name}>{f.name}</span>
              <span className="file-chip-size">{f.sizeFormatted}</span>
              <button
                className="file-chip-remove"
                onClick={() => removeFile(f.id)}
                title={`Remove ${f.name}`}
                aria-label={`Remove ${f.name}`}
              >
                <XIcon />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Input row: [+] [text] [mic] [send] */}
      <div className="input-container">
        <AttachmentMenu onFilesSelected={addFiles} />

        <textarea
          ref={inputRef}
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Message AT Intelligence..."
          disabled={disabled}
          aria-label="Chat input"
          rows={1}
        />

        <VoiceRecorder onTranscript={handleTranscript} />

        <button
          className="send-btn"
          onClick={handleSend}
          disabled={!canSend}
          title="Send message"
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </div>
    </footer>
  );
}
