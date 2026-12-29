import { useEffect, useRef, useState } from 'react';
export function useRequest(language: string) {
  const active = useRef<symbol | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    setError('');
    setLoading(false);
    return () => {
      active.current = null;
    };
  }, [language]);
  async function run<T>(task: () => Promise<T>, commit: (value: T) => void) {
    if (active.current) return;
    const ticket = Symbol();
    active.current = ticket;
    setLoading(true);
    setError('');
    try {
      const result = await task();
      if (active.current === ticket) commit(result);
    } catch (e) {
      if (active.current === ticket) setError(e instanceof Error ? e.message : String(e));
    } finally {
      if (active.current === ticket) {
        active.current = null;
        setLoading(false);
      }
    }
  }
  return { run, loading, error, setError };
}
export function useRecorder(language: string, onAudio: (blob: Blob) => void, onError: () => void) {
  const current = useRef<MediaRecorder | null>(null);
  const version = useRef(0);
  const [phase, setPhase] = useState<'idle' | 'waiting' | 'recording'>('idle');
  function release(stream?: MediaStream) {
    stream?.getTracks().forEach((track) => track.stop());
  }
  useEffect(() => {
    setPhase('idle');
    return () => {
      version.current++;
      const recorder = current.current;
      current.current = null;
      if (recorder) {
        recorder.onstop = null;
        if (recorder.state !== 'inactive') recorder.stop();
        release(recorder.stream);
      }
    };
  }, [language]);
  async function toggle() {
    if (current.current) {
      if (current.current.state === 'recording') {
        setPhase('waiting');
        current.current.stop();
      }
      return;
    }
    if (phase !== 'idle') return;
    const token = ++version.current;
    let stream: MediaStream | undefined;
    setPhase('waiting');
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (version.current !== token) {
        release(stream);
        return;
      }
      const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg;codecs=opus'].find((t) =>
        MediaRecorder.isTypeSupported(t),
      );
      const recorder = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
      const chunks: Blob[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onerror = () => {
        chunks.length = 0;
        recorder.ondataavailable = null;
      };
      recorder.onstop = () => {
        release(stream);
        if (token !== version.current) return;
        current.current = null;
        setPhase('idle');
        if (chunks.length) onAudio(new Blob(chunks, { type: recorder.mimeType || chunks[0].type }));
        else onError();
      };
      current.current = recorder;
      recorder.start();
      setPhase('recording');
    } catch {
      release(stream);
      if (version.current === token) {
        current.current = null;
        setPhase('idle');
        onError();
      }
    }
  }
  return { toggle, recording: phase === 'recording', pending: phase === 'waiting' };
}
