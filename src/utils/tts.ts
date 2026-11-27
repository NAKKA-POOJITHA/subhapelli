import { Language } from '../i18n/translations';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore errors from browsers with restricted speech API
  }
}

export function speakText(
  text: string,
  language: Language,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  if (!isSpeechSupported()) {
    callbacks?.onEnd?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    if (language === 'te') {
      const teVoice = voices.find((v) => v.lang.toLowerCase().startsWith('te'));
      utterance.lang = teVoice ? teVoice.lang : 'te-IN';
      if (teVoice) utterance.voice = teVoice;
    } else {
      const enVoice =
        voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      utterance.lang = enVoice ? enVoice.lang : 'en-IN';
      if (enVoice) utterance.voice = enVoice;
    }

    utterance.rate = 0.92; // Slightly slower for clear comprehension
    utterance.pitch = 1.0;

    utterance.onstart = () => callbacks?.onStart?.();
    utterance.onend = () => callbacks?.onEnd?.();
    utterance.onerror = () => callbacks?.onEnd?.();

    window.speechSynthesis.speak(utterance);
  } catch {
    callbacks?.onEnd?.();
  }
}
