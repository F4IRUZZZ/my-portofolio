import { useCallback, useEffect, useRef, useState } from 'react';
import { playSound, type SfxType } from '@/lib/sfx';

const STORAGE_KEY = 'portfolio-sound';

export function useSfx() {
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const contextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      enabledRef.current = window.localStorage.getItem(STORAGE_KEY) === 'on';
      setEnabled(enabledRef.current);
    } catch {
      // localStorage bisa diblokir; pakai nilai bawaan.
    }
    return () => {
      void contextRef.current?.close().catch(() => {});
      contextRef.current = null;
    };
  }, []);

  const playSfx = useCallback((type: SfxType) => {
    if (!enabledRef.current || !window.AudioContext) return;
    contextRef.current ??= new AudioContext();
    if (contextRef.current.state === 'suspended') void contextRef.current.resume().catch(() => {});
    playSound(contextRef.current, type);
  }, []);

  const toggleSfx = useCallback(() => {
    enabledRef.current = !enabledRef.current;
    setEnabled(enabledRef.current);
    try {
      window.localStorage.setItem(STORAGE_KEY, enabledRef.current ? 'on' : 'off');
    } catch {
      // abaikan
    }
    playSfx('switch');
  }, [playSfx]);

  return { sfxEnabled: enabled, toggleSfx, playSfx };
}
