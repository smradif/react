import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { useGameProviderHelper } from './useGameProviderHelper';

const originalAudioContext = Object.getOwnPropertyDescriptor(window, 'AudioContext');
const originalWebkitAudioContext = Object.getOwnPropertyDescriptor(
  window,
  'webkitAudioContext',
);

const setWindowProperty = (name: 'AudioContext' | 'webkitAudioContext', value: unknown) => {
  Object.defineProperty(window, name, {
    configurable: true,
    writable: true,
    value,
  });
};

const createAudioMocks = () => {
  const oscillator = {
    type: '',
    frequency: { value: 0 },
    connect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
  };
  const gain = {
    gain: {
      setValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
    connect: vi.fn(),
  };
  const context = {
    currentTime: 10,
    destination: {},
    createOscillator: vi.fn(() => oscillator),
    createGain: vi.fn(() => gain),
  };
  const AudioContextMock = vi.fn(function () {
    return context;
  });

  return {
    AudioContextMock,
    context,
    gain,
    oscillator,
  };
};

describe('useGameProviderHelper', () => {
  afterEach(() => {
    if (originalAudioContext) {
      Object.defineProperty(window, 'AudioContext', originalAudioContext);
    } else {
      Reflect.deleteProperty(window, 'AudioContext');
    }
    if (originalWebkitAudioContext) {
      Object.defineProperty(window, 'webkitAudioContext', originalWebkitAudioContext);
    } else {
      Reflect.deleteProperty(window, 'webkitAudioContext');
    }
  });

  it('does not create audio when sound is disabled', () => {
    const { AudioContextMock } = createAudioMocks();
    setWindowProperty('AudioContext', AudioContextMock);
    const { result } = renderHook(() => useGameProviderHelper({
      sound: false,
      status: 'ready',
    }));

    act(() => result.current.playTone());

    expect(AudioContextMock).not.toHaveBeenCalled();
  });

  it('creates one context and configures a tone', () => {
    const { AudioContextMock, context, gain, oscillator } = createAudioMocks();
    setWindowProperty('AudioContext', AudioContextMock);
    const { result } = renderHook(() => useGameProviderHelper({
      sound: true,
      status: 'ready',
    }));

    act(() => result.current.playTone());
    act(() => result.current.playTone(900, 0.2));

    expect(AudioContextMock).toHaveBeenCalledOnce();
    expect(context.createOscillator).toHaveBeenCalledTimes(2);
    expect(oscillator.type).toBe('sine');
    expect(oscillator.frequency.value).toBe(900);
    expect(gain.gain.setValueAtTime).toHaveBeenCalledWith(0.045, 10);
    expect(gain.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(
      0.001,
      10.2,
    );
    expect(oscillator.connect).toHaveBeenCalledWith(gain);
    expect(gain.connect).toHaveBeenCalledWith(context.destination);
    expect(oscillator.start).toHaveBeenCalledTimes(2);
    expect(oscillator.stop).toHaveBeenLastCalledWith(10.2);
  });

  it('falls back to webkitAudioContext', () => {
    const { AudioContextMock } = createAudioMocks();
    setWindowProperty('AudioContext', undefined);
    setWindowProperty('webkitAudioContext', AudioContextMock);
    const { result } = renderHook(() => useGameProviderHelper({
      sound: true,
      status: 'ready',
    }));

    act(() => result.current.playTone());

    expect(AudioContextMock).toHaveBeenCalledOnce();
  });

  it('returns quietly when no audio context is available', () => {
    setWindowProperty('AudioContext', undefined);
    setWindowProperty('webkitAudioContext', undefined);
    const { result } = renderHook(() => useGameProviderHelper({
      sound: true,
      status: 'ready',
    }));

    expect(() => act(() => result.current.playTone())).not.toThrow();
  });

  it('returns quietly when audio setup throws', () => {
    const AudioContextMock = vi.fn(() => {
      throw new Error('Audio unavailable');
    });
    setWindowProperty('AudioContext', AudioContextMock);
    const { result } = renderHook(() => useGameProviderHelper({
      sound: true,
      status: 'ready',
    }));

    expect(() => act(() => result.current.playTone())).not.toThrow();
  });

  it.each([
    { status: 'playing' as const, nextStatus: 'paused' },
    { status: 'paused' as const, nextStatus: 'playing' },
    { status: 'ready' as const, nextStatus: 'playing' },
    { status: 'over' as const, nextStatus: 'over' },
  ])('changes $status to $nextStatus', ({ status, nextStatus }) => {
    const { result } = renderHook(() => useGameProviderHelper({
      sound: false,
      status,
    }));

    expect(result.current.getStatus()).toBe(nextStatus);
  });
});
