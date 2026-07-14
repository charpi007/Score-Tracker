import { Game } from './types';

export function loadActiveGame(): Game | null {
  try {
    const data = localStorage.getItem('score_keeper_active_game');
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error('Error loading active game:', e);
    return null;
  }
}

export function saveActiveGame(game: Game | null): void {
  try {
    if (game) {
      localStorage.setItem('score_keeper_active_game', JSON.stringify(game));
    } else {
      localStorage.removeItem('score_keeper_active_game');
    }
  } catch (e) {
    console.error('Error saving active game:', e);
  }
}

export function loadHistory(): Game[] {
  try {
    const data = localStorage.getItem('score_keeper_history');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error loading game history:', e);
    return [];
  }
}

export function saveHistory(history: Game[]): void {
  try {
    localStorage.setItem('score_keeper_history', JSON.stringify(history));
  } catch (e) {
    console.error('Error saving game history:', e);
  }
}

export function addGameToHistory(game: Game): Game[] {
  const history = loadHistory();
  // Avoid duplicate saves
  const filtered = history.filter((g) => g.id !== game.id);
  const updated = [game, ...filtered];
  saveHistory(updated);
  return updated;
}

export function deleteGameFromHistory(gameId: string): Game[] {
  const history = loadHistory();
  const updated = history.filter((g) => g.id !== gameId);
  saveHistory(updated);
  return updated;
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

export function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (e) {
    return dateString;
  }
}
