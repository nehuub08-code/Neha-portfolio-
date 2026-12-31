import type { PortfolioData, ThemeMode } from '../types';
import { createInitialPortfolioData } from '../data/seed';

const PORTFOLIO_STORAGE_KEY = 'pdu_neha_borkar_v2';
const THEME_STORAGE_KEY = 'pdu_theme_v1';

export function loadPortfolioData(): PortfolioData {
  return createInitialPortfolioData();
}

export function savePortfolioData(data: PortfolioData): boolean {
  try {
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function loadThemeMode(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

export function saveThemeMode(mode: ThemeMode): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // Ignore storage access errors
  }
}
