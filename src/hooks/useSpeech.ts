import { useState, useCallback, useEffect, useRef } from "react";

export function useSpeech() {
  const [accent, setAccent] = useState<"en-GB" | "en-US">("en-GB");
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        voicesRef.current = list;
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = accent;
      utterance.rate = 0.9; // clear, steady classroom teaching rate

      const availableVoices =
        voicesRef.current.length > 0
          ? voicesRef.current
          : window.speechSynthesis.getVoices();

      const exactVoice = availableVoices.find((v) =>
        v.lang.toLowerCase().startsWith(accent.toLowerCase())
      );
      const fallbackEnglishVoice = availableVoices.find((v) =>
        v.lang.toLowerCase().startsWith("en")
      );

      if (exactVoice) {
        utterance.voice = exactVoice;
      } else if (fallbackEnglishVoice) {
        utterance.voice = fallbackEnglishVoice;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [accent]
  );

  return { speak, accent, setAccent, isSpeaking };
}
