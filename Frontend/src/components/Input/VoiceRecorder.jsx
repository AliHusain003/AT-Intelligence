import { useSpeechRecognition } from '../../hooks/useSpeechRecognition';

function MicIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8"  y1="23" x2="16" y2="23" />
    </svg>
  );
}

function StopIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
      <rect x="6" y="6" width="12" height="12" rx="2" />
    </svg>
  );
}

function MicOffIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="1" y1="1" x2="23" y2="23" />
      <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
      <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8"  y1="23" x2="16" y2="23" />
    </svg>
  );
}

// Determine why voice input is unsupported so we show a useful tooltip
function getUnsupportedReason() {
  if (typeof window === 'undefined') return 'Voice input unavailable';
  const hasApi = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!hasApi) return 'Voice input requires Chrome or Edge';
  if (!window.isSecureContext) return 'Voice input requires HTTPS — open the app over https://';
  return 'Voice input unavailable';
}

export default function VoiceRecorder({ onTranscript }) {
  const { isListening, isSupported, error, startListening, stopListening } = useSpeechRecognition({
    onResult: (text, isFinal) => {
      if (isFinal && text.trim()) onTranscript(text.trim());
    },
  });

  if (!isSupported) {
    return (
      <button
        className="voice-btn unsupported"
        disabled
        title={getUnsupportedReason()}
        aria-label="Voice input not supported"
      >
        <MicOffIcon />
      </button>
    );
  }

  const tooltip = error
    ? `Mic error: ${error} — tap to retry`
    : isListening
    ? 'Tap to stop recording'
    : 'Start voice input';

  return (
    <button
      className={`voice-btn${isListening ? ' listening' : ''}`}
      onClick={isListening ? stopListening : startListening}
      title={tooltip}
      aria-label={isListening ? 'Stop recording' : 'Voice input'}
    >
      {isListening ? <StopIcon /> : <MicIcon />}
    </button>
  );
}
