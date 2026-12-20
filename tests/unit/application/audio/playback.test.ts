import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  isSynthPlayback,
  startFilePlayback,
  stopPlayback,
  type ActivePlayback,
} from "@/application/audio/playback";

/*
 * playback.ts runs on browser APIs (`Audio`, MatrixSoundtrack), so the tests
 * stub a minimal `Audio` that records listeners and can be driven to fire
 * `canplay` or `error`. That is the seam the module was written around: the
 * promise resolves on `canplay` (not `play`) and rejects on `error`, exactly
 * the two behaviours that keep a reader from getting silence behind a live
 * button.
 */

class FakeAudio {
  src = "";
  loop = false;
  preload = "";
  volume = 1;
  currentTime = 0;
  listeners: Record<string, Array<() => void>> = {};
  load = vi.fn();
  play = vi.fn(() => Promise.resolve());
  pause = vi.fn();

  addEventListener(type: string, cb: () => void): void {
    (this.listeners[type] ??= []).push(cb);
  }
  removeEventListener(type: string, cb: () => void): void {
    this.listeners[type] = (this.listeners[type] ?? []).filter((f) => f !== cb);
  }
  emit(type: string): void {
    (this.listeners[type] ?? []).slice().forEach((f) => f());
  }
}

let last: FakeAudio | null = null;
// `function` regular (não arrow) porque startFilePlayback faz `new Audio()` e
// uma arrow não é construível. Retorna a instância e a guarda em `last`.
const AudioStub = vi.fn(function makeAudio() {
  const created = new FakeAudio();
  last = created;
  return created;
});

beforeEach(() => {
  last = null;
  AudioStub.mockClear();
  vi.stubGlobal("Audio", AudioStub);
});
afterEach(() => {
  vi.unstubAllGlobals();
});

describe("isSynthPlayback", () => {
  it("recognises the synth by a start() the audio element lacks", () => {
    expect(isSynthPlayback({ start: () => {}, pause: () => {} } as unknown as ActivePlayback)).toBe(
      true,
    );
  });

  it("does not call an audio element — nor an empty slot — a synth", () => {
    expect(isSynthPlayback(new FakeAudio() as unknown as ActivePlayback)).toBe(false);
    expect(isSynthPlayback(null)).toBe(false);
  });
});

describe("startFilePlayback", () => {
  it("resolves on canplay, arms the slot, and configures the element", async () => {
    const slot: { current: ActivePlayback } = { current: null };
    const pending = startFilePlayback("x.mp3", true, slot);

    expect(last).not.toBeNull();
    expect(last!.src).toBe("x.mp3");
    expect(last!.loop).toBe(true);
    expect(slot.current).toBe(last as unknown as ActivePlayback);

    last!.emit("canplay");
    await expect(pending).resolves.toBeUndefined();
    expect(last!.play).toHaveBeenCalledOnce();
  });

  it("rejects — naming the path — when the element errors", async () => {
    const pending = startFilePlayback("bad.mp3", false, { current: null });
    last!.emit("error");
    await expect(pending).rejects.toThrow(/bad\.mp3 could not be played/);
  });
});

describe("stopPlayback", () => {
  it("pauses and rewinds an audio element, then clears the slot", async () => {
    const el = new FakeAudio();
    el.currentTime = 5;
    const slot: { current: ActivePlayback } = { current: el as unknown as ActivePlayback };

    await stopPlayback(slot);

    expect(el.pause).toHaveBeenCalledOnce();
    expect(el.currentTime).toBe(0);
    expect(slot.current).toBeNull();
  });

  it("stops a synth and clears the slot", async () => {
    const stop = vi.fn();
    const slot: { current: ActivePlayback } = {
      current: { start: () => {}, stop } as unknown as ActivePlayback,
    };

    await stopPlayback(slot);

    expect(stop).toHaveBeenCalledOnce();
    expect(slot.current).toBeNull();
  });

  it("tolerates an empty slot", async () => {
    await expect(stopPlayback({ current: null })).resolves.toBeUndefined();
  });
});