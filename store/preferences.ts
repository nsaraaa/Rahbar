import { useEffect, useState } from 'react';
import { DarkColors, LightColors, type AppColors } from '@/constants/theme';

export type ThemeMode = 'light' | 'dark';
export type Language = 'en' | 'ur';

export interface Preferences {
  theme: ThemeMode;
  language: Language;
}

const STORAGE_KEY = 'rahbar.preferences';

const defaultPreferences: Preferences = {
  theme: 'light',
  language: 'en',
};

let preferences: Preferences = { ...defaultPreferences };
const listeners: Array<() => void> = [];

function canUseLocalStorage() {
  return typeof globalThis !== 'undefined' && 'localStorage' in globalThis;
}

function notify() {
  listeners.forEach(fn => fn());
}

function loadPreferences() {
  if (!canUseLocalStorage()) return;

  try {
    const saved = globalThis.localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    const parsed = JSON.parse(saved) as Partial<Preferences>;
    preferences = {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      language: parsed.language === 'ur' ? 'ur' : 'en',
    };
  } catch {
    preferences = { ...defaultPreferences };
  }
}

function persistPreferences() {
  if (!canUseLocalStorage()) return;
  globalThis.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}

loadPreferences();

export function getPreferences() {
  return preferences;
}

export function setPreferences(updates: Partial<Preferences>) {
  preferences = { ...preferences, ...updates };
  persistPreferences();
  notify();
}

export function getPreferenceColors(theme: ThemeMode): AppColors {
  return theme === 'dark' ? DarkColors : LightColors;
}

export function usePreferences() {
  const [state, setState] = useState<Preferences>({ ...preferences });

  useEffect(() => {
    const update = () => setState({ ...preferences });
    listeners.push(update);
    update();
    return () => {
      const idx = listeners.indexOf(update);
      if (idx >= 0) listeners.splice(idx, 1);
    };
  }, []);

  return {
    ...state,
    colors: getPreferenceColors(state.theme),
    setPreferences,
  };
}
