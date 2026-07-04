import { useEffect, useRef } from "react";

import { useSnakeStore } from "@/store/useSnakeStore";

type ToneShape = OscillatorType;

export function useSnakeAudio() {
  const soundEnabled = useSnakeStore((state) => state.soundEnabled);
  const eventVersion = useSnakeStore((state) => state.eventVersion);
  const lastEvent = useSnakeStore((state) => state.lastEvent);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (!soundEnabled || !lastEvent) {
      return;
    }

    if (typeof window === "undefined" || !window.AudioContext) {
      return;
    }

    const context = audioContextRef.current ?? new window.AudioContext();
    audioContextRef.current = context;

    const playTone = (frequency: number, duration: number, type: ToneShape, gain = 0.02, delay = 0) => {
      const oscillator = context.createOscillator();
      const gainNode = context.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, context.currentTime + delay);
      gainNode.gain.setValueAtTime(gain, context.currentTime + delay);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + delay + duration);
      oscillator.connect(gainNode);
      gainNode.connect(context.destination);
      oscillator.start(context.currentTime + delay);
      oscillator.stop(context.currentTime + delay + duration);
    };

    void context.resume();

    if (lastEvent === "eat") {
      playTone(660, 0.08, "triangle", 0.028);
      playTone(880, 0.09, "triangle", 0.02, 0.05);
      return;
    }

    if (lastEvent === "crash") {
      playTone(220, 0.16, "sawtooth", 0.03);
      playTone(150, 0.2, "square", 0.02, 0.06);
      return;
    }

    if (lastEvent === "start" || lastEvent === "reset" || lastEvent === "resume") {
      playTone(440, 0.06, "square", 0.02);
      playTone(520, 0.08, "triangle", 0.016, 0.05);
    }
  }, [eventVersion, lastEvent, soundEnabled]);
}
