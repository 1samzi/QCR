"use client";

import { useSyncExternalStore } from "react";
import { lineKey, MAX_QTY, validateItem, type CartItem } from "@/lib/cart";

// A tiny persistent cart store backed by localStorage.
const STORAGE_KEY = "qcr-cart-v1";
const EMPTY: CartItem[] = [];
let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    if (Array.isArray(parsed)) items = (parsed as CartItem[]).filter((i) => validateItem(i) === null);
  } catch {
    items = EMPTY;
  }
}

function commit(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* storage full or disabled: cart still works for this visit */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      loaded = false;
      load();
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return items;
}

const getServerSnapshot = () => EMPTY;
const getHydrated = () => true;
const getNotHydrated = () => false;
const noopSubscribe = () => () => {};

export const cart = {
  add(item: CartItem) {
    load();
    const key = lineKey(item);
    const existing = items.find((i) => lineKey(i) === key);
    if (existing) {
      commit(items.map((i) => (i === existing ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + item.quantity) } : i)));
    } else {
      commit([...items, item]);
    }
  },
  setQuantity(key: string, quantity: number) {
    const q = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity) || 1));
    commit(items.map((i) => (lineKey(i) === key ? { ...i, quantity: q } : i)));
  },
  remove(key: string) {
    commit(items.filter((i) => lineKey(i) !== key));
  },
  clear() {
    commit(EMPTY);
  },
};

export function useCart(): CartItem[] {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** False during SSR and the first client render, so cart UIs can avoid flashing "empty". */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, getHydrated, getNotHydrated);
}
