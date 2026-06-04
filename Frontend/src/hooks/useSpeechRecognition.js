import { useState, useEffect, useRef, useCallback } from 'react';

const SR = typeof window !== 'undefined'
  ? (window.SpeechRecognition || window.webkitSpeechRecognition)
  : null;

// Speech Recognition requires a secure context on real devices.
// localhost/127.0.0.1 are exempt; everything else needs HTTPS.
const secureCtx = typeof window !== 'undefined' ? window.isSecureContext : false;

export function useSpeechRecognition({ onResult, onEnd } = {}) {
  const [isListening, setIsListening]   = useState(false);
  // Requires both API support AND a secure context (HTTPS / localhost)
  const [isSupported]                   = useState(!!(SR && secureCtx));
  const [error, setError]               = useState(null);
  const recognitionRef                  = useRef(null);
  const onResultRef = useRef(onResult);
  const onEndRef    = useRef(onEnd);
  useEffect(() => { onResultRef.current = onResult; }, [onResult]);
  useEffect(() => { onEndRef.current    = onEnd;    }, [onEnd]);

  useEffect(() => {
    if (!isSupported) return;

    const recognition = new SR();
    recognition.continuous      = false;
    // interimResults=false is more reliable on mobile browsers
    recognition.interimResults  = false;
    recognition.lang            = 'en-US';
    recognition.maxAlternatives = 1;

    recognition.onresult = event => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript;
        }
      }
      if (transcript.trim()) {
        onResultRef.current?.(transcript.trim(), true);
      }
    };

    recognition.onerror = event => {
      if (event.error !== 'aborted') setError(event.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
      onEndRef.current?.();
    };

    recognitionRef.current = recognition;
    return () => { try { recognition.abort(); } catch {} };
  }, [isSupported]);

  const startListening = useCallback(() => {
    if (!isSupported || !recognitionRef.current) return;
    setError(null);
    try {
      recognitionRef.current.start();
      setIsListening(true);
    } catch {
      // recognition already active — safe to ignore
    }
  }, [isSupported]);

  const stopListening = useCallback(() => {
    try { recognitionRef.current?.stop(); } catch {}
    setIsListening(false);
  }, []);

  return { isListening, isSupported, error, startListening, stopListening };
}
