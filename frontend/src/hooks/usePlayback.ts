import { useCallback, useEffect, useRef, useState } from 'react';
import { chunks, synthesizeSpeech } from '@/lib/api';
type Clip = { id: string; label: string; state: 'loading' | 'playing' | 'paused' };
export type Playback = ReturnType<typeof usePlayback>;

export function usePlayback(language: string, report: (s: string) => void) {
  const [clip, setClip] = useState<Clip>();
  const owner = useRef<AbortController | null>(null);
  const element = useRef<HTMLAudioElement | null>(null);
  const stop = useCallback(() => {
    owner.current?.abort();
    owner.current = null;
    const old = element.current;
    element.current = null;
    if (old) {
      old.pause();
      old.removeAttribute('src');
      old.load();
    }
    setClip(undefined);
  }, []);
  useEffect(() => stop, [stop, language]);
  function speak(id: string, label: string, text: string, pace = 1) {
    stop();
    if (!text.trim()) return;
    const controller = new AbortController();
    owner.current = controller;
    const { signal } = controller;
    const queue = chunks(text, 2500);
    const audio = new Audio();
    element.current = audio;
    function update(state: Clip['state']) {
      if (!signal.aborted) setClip({ id, label, state });
    }
    function fail() {
      if (!signal.aborted) {
        stop();
        report(label);
      }
    }
    audio.onplaying = () => update('playing');
    audio.onwaiting = () => update('loading');
    audio.onpause = () => {
      if (!audio.ended) update('paused');
    };
    audio.onerror = fail;
    async function next() {
      if (signal.aborted) return;
      const part = queue.shift();
      if (!part) {
        stop();
        return;
      }
      update('loading');
      try {
        const src = await synthesizeSpeech(part, language, pace, signal);
        if (signal.aborted) return;
        audio.src = src;
        await audio.play();
      } catch {
        fail();
      }
    }
    audio.onended = () => void next();
    void next();
  }
  function toggle() {
    const audio = element.current;
    if (!audio || !clip || clip.state === 'loading') return;
    if (!audio.paused) audio.pause();
    else
      void audio.play().catch(() => {
        if (element.current === audio) {
          stop();
          report(clip.label);
        }
      });
  }
  function rewind() {
    const a = element.current;
    if (a?.readyState) a.currentTime = Math.max(0, a.currentTime - 10);
  }
  return { clip, stop, speak, toggle, rewind };
}
