import { useState, useCallback } from 'react';
import { formatFileSize, getFileIcon } from '../utils/fileHelpers';

export function useFileUpload() {
  const [files, setFiles] = useState([]);

  const addFiles = useCallback(fileList => {
    const incoming = Array.from(fileList).map(file => ({
      id:            `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      name:          file.name,
      size:          file.size,
      type:          file.type,
      sizeFormatted: formatFileSize(file.size),
      icon:          getFileIcon(file.name),
      raw:           file,
    }));
    setFiles(prev => [...prev, ...incoming]);
  }, []);

  const removeFile = useCallback(id => {
    setFiles(prev => prev.filter(f => f.id !== id));
  }, []);

  const clearFiles = useCallback(() => setFiles([]), []);

  return { files, addFiles, removeFile, clearFiles };
}
