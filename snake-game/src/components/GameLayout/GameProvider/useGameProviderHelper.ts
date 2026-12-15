import { useCallback, useRef } from "react";
import type { GameStatus } from "../types";

interface Props {
    sound: boolean;
    status: GameStatus
}

export const useGameProviderHelper = ({ sound, status }: Props) => {
    const audioRef = useRef<AudioContext | null>(null);
    const playTone = useCallback((frequency = 520, duration = 0.07) => {
        if (!sound) return;
        try {
            const audioWindow = window as typeof window & {
                webkitAudioContext?: typeof AudioContext;
            };
            const AudioContextClass = audioWindow.AudioContext || audioWindow.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!audioRef.current) audioRef.current = new AudioContextClass();
            const ctx = audioRef.current;
            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();
            oscillator.type = 'sine';
            oscillator.frequency.value = frequency;
            gain.gain.setValueAtTime(0.045, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            oscillator.connect(gain);
            gain.connect(ctx.destination);
            oscillator.start();
            oscillator.stop(ctx.currentTime + duration);
        } catch { /* Audio is an optional enhancement. */ }
    }, [sound]);

    const getStatus = useCallback(() => {
        switch (status) {
            case 'playing':
                return 'paused';
            case 'paused':
            case 'ready':
                return 'playing';
            default:
                return status;
        }
    }, [status]);

    return {
        playTone,
        getStatus
    }
}