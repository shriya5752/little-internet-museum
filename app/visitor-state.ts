"use client";

import { useSyncExternalStore } from "react";
import { decodeIds } from "./catalog";

const pinsKey = "little-internet-museum:pins";
const exploredKey = "little-internet-museum:explored";
const eventName = "museum:visitor-state";
const memory = new Map<string, string>();

function subscribe(callback: () => void) {
  window.addEventListener(eventName, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(eventName, callback);
    window.removeEventListener("storage", callback);
  };
}

function read(key: string, session: boolean) {
  try {
    return memory.get(key) ?? (session ? sessionStorage : localStorage).getItem(key) ?? "[]";
  } catch {
    return memory.get(key) ?? "[]";
  }
}

function write(key: string, ids: string[], session: boolean) {
  const value = JSON.stringify(ids);
  try {
    (session ? sessionStorage : localStorage).setItem(key, value);
    memory.delete(key);
  } catch {
    memory.set(key, value);
  }
  window.dispatchEvent(new Event(eventName));
}

export function usePins() {
  const snapshot = useSyncExternalStore(subscribe, () => read(pinsKey, false), () => null);
  return { pins: decodeIds(snapshot ?? "[]"), ready: snapshot !== null };
}

export function useExplored() {
  return decodeIds(useSyncExternalStore(subscribe, () => read(exploredKey, true), () => "[]"));
}

export function togglePin(id: string) {
  const pins = decodeIds(read(pinsKey, false));
  write(pinsKey, pins.includes(id) ? pins.filter((pin) => pin !== id) : [...pins, id], false);
}

export function markExplored(id: string) {
  const explored = decodeIds(read(exploredKey, true));
  if (!explored.includes(id)) write(exploredKey, [...explored, id], true);
}

