import { useState, useRef, useEffect } from 'react';
import { ACCEPTED_FILE_TYPES } from '../../utils/fileHelpers';

function PlusIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5"  y1="12" x2="19" y2="12" />
    </svg>
  );
}

export default function AttachmentMenu({ onFilesSelected }) {
  const [isOpen, setIsOpen]   = useState(false);
  const wrapperRef            = useRef(null);
  const fileInputRef          = useRef(null);
  const folderInputRef        = useRef(null);

  // Set webkitdirectory imperatively (JSX doesn't handle vendor attributes reliably)
  useEffect(() => {
    if (folderInputRef.current) {
      folderInputRef.current.webkitdirectory = true;
    }
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = e => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleFileChange = e => {
    if (e.target.files?.length) {
      onFilesSelected(e.target.files);
      // Reset input so the same file can be re-selected
      e.target.value = '';
    }
    setIsOpen(false);
  };

  const openFile   = () => { fileInputRef.current?.click();   setIsOpen(false); };
  const openFolder = () => { folderInputRef.current?.click(); setIsOpen(false); };

  return (
    <div className="attach-wrapper" ref={wrapperRef}>
      <button
        className={`attach-btn${isOpen ? ' open' : ''}`}
        onClick={() => setIsOpen(v => !v)}
        title="Add attachment"
        aria-label="Add attachment"
        type="button"
      >
        <PlusIcon />
      </button>

      {isOpen && (
        <div className="attach-dropdown" role="menu">
          <button className="attach-option" onClick={openFile} role="menuitem">
            <span>📄</span>
            <span>Upload File</span>
          </button>
          <button className="attach-option" onClick={openFolder} role="menuitem">
            <span>📁</span>
            <span>Upload Folder</span>
          </button>
        </div>
      )}

      {/* Hidden file inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={ACCEPTED_FILE_TYPES}
        onChange={handleFileChange}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
      <input
        ref={folderInputRef}
        type="file"
        multiple
        onChange={handleFileChange}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
