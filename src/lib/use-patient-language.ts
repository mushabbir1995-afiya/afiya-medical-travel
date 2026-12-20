"use client";

import { useSyncExternalStore } from "react";
import { isPatientLanguage, LANGUAGE_STORAGE_KEY } from "@/lib/languages";

const LANGUAGE_EVENT = "niyyah-language";

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(LANGUAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(LANGUAGE_EVENT, onStoreChange);
  };
}

function getLanguage() {
  const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY) ?? "";
  return isPatientLanguage(saved) ? saved : "";
}

export function setPatientLanguage(next: string) {
  if (isPatientLanguage(next)) window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
  else window.localStorage.removeItem(LANGUAGE_STORAGE_KEY);
  window.dispatchEvent(new Event(LANGUAGE_EVENT));
}

export function usePatientLanguage() {
  return useSyncExternalStore(subscribe, getLanguage, () => "");
}
