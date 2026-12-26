import { useCallback, useEffect, useRef, useState } from 'react';

export function useAudioGuide() {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [supported, setSupported] = useState(true);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    activeUtteranceRef.current = null;
    setSpeakingId(null);
  }, []);

  const toggleSpeak = useCallback(
    (id: string, text: string) => {
      if (!supported) return false;
      if (speakingId === id) {
        stop();
        return false;
      }
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-IN';
      utterance.rate = 0.96;
      utterance.pitch = 1.0;

      // Prefer an Indian English or natural English voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.toLowerCase() === 'en-in') ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en-gb')) ||
        voices.find((v) => v.lang.toLowerCase().startsWith('en'));
      if (preferred) utterance.voice = preferred;

      utterance.onend = () => {
        if (activeUtteranceRef.current === utterance) {
          setSpeakingId(null);
          activeUtteranceRef.current = null;
        }
      };
      utterance.onerror = () => {
        if (activeUtteranceRef.current === utterance) {
          setSpeakingId(null);
          activeUtteranceRef.current = null;
        }
      };

      activeUtteranceRef.current = utterance;
      setSpeakingId(id);
      window.speechSynthesis.speak(utterance);
      return true;
    },
    [supported, speakingId, stop],
  );

  return {
    speakingId,
    supported,
    toggleSpeak,
    stop,
    isSpeaking: (id: string) => speakingId === id,
  };
}
