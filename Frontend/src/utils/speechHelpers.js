export function isSpeechSupported() {
  return typeof window !== 'undefined' &&
    !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function getSpeechError(code) {
  const map = {
    'no-speech':           'No speech detected. Please try again.',
    'audio-capture':       'Microphone not found. Check your device.',
    'not-allowed':         'Microphone access denied. Enable it in browser settings.',
    'network':             'Network error. Check your connection.',
    'aborted':             'Speech recognition stopped.',
    'service-not-allowed': 'Speech service not available.',
  };
  return map[code] ?? 'Speech recognition error. Please try again.';
}
