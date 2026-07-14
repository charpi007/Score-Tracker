import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from './types';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    appName: "Score Tracker",
    appDesc: "Easily track scores for your favorite board games in real time with interactive charts and persistent history.",
    newGame: "New Game",
    activeGame: "Active Game",
    abandon: "Abandon",
    resume: "Resume",
    confirmAbandonTitle: "Are you sure you want to abandon this game?",
    confirmAbandonDesc: "All current scores will be lost.",
    cancel: "Cancel",
    yesAbandon: "Yes, abandon",
    historyTitle: "Completed Game History",
    historyEmpty: "No games recorded",
    historyEmptyDesc: "Completed games will appear here with the final ranking and scores.",
    gamePlural: "games",
    gameSingular: "game",
    playersPlural: "players",
    playersSingular: "player",
    winnerLabel: "Winner",
    pts: "pts",
    deleteHistoryTitle: "Delete permanently?",
    delete: "Delete",
    backToHome: "Back to Home",
    back: "Back",
    gameTitleLabel: "Game Name / Session Title",
    gameTitlePlaceholder: "e.g. Scrabble, Uno, Monopoly...",
    numPlayersLabel: "Number of players",
    playerSetupTitle: "Player Setup",
    maxPlayersDesc: "Maximum 12 players",
    playerIndexLabel: "Player",
    startGameBtn: "Start Game",
    activeSessionHeader: "Active Track",
    chartsBtn: "Chart",
    saveBtn: "Save",
    resetScoresBtn: "Reset Scores",
    saveAndFinishBtn: "Save & Finish Game",
    resetConfirmTitle: "Reset scores?",
    resetConfirmDesc: "All scores for this game will be set to 0. This action cannot be undone.",
    yesReset: "Yes, reset",
    finishConfirmTitle: "Finish the game?",
    finishConfirmDesc: "The game will be saved to your history with the final rankings. You can view the scores and progression charts at any time.",
    predictedRanking: "Predicted Final Ranking",
    keepPlaying: "Keep playing",
    yesSave: "Yes, save",
    scoreChartTitle: "Score Chart",
    archivedBadge: "Archived",
    scoreComparison: "Score Comparison",
    zeroLineLabel: "Reference line at 0",
    scoreLogTitle: "Score Log",
    noHistoryYet: "No score history yet.",
    scoredLabel: "scored",
    totalLabel: "Total",
    activeBadge: "Active",
    madeWithElegance: "Made with elegance",
    validateBtn: "Validate",
    manualEntryPlaceholder: "Manual entry e.g. +15, -8",
    copied: "Copied!",
    sessionStartedWith: "Session started with {count} players",
    system: "System",
    resetLog: "Reset",
    copyright: "Score Tracker © {year} • Made with elegance",
  },
  fr: {
    appName: "Suivi de Scores",
    appDesc: "Gérez facilement les scores de vos jeux de société favoris en temps réel avec des graphiques interactifs et un historique persistant.",
    newGame: "Nouvelle partie",
    activeGame: "Partie en cours",
    abandon: "Abandonner",
    resume: "Reprendre",
    confirmAbandonTitle: "Êtes-vous sûr de vouloir abandonner cette partie ?",
    confirmAbandonDesc: "Les scores en cours seront perdus.",
    cancel: "Annuler",
    yesAbandon: "Oui, abandonner",
    historyTitle: "Historique des parties terminées",
    historyEmpty: "Aucune partie enregistrée",
    historyEmptyDesc: "Les parties terminées apparaîtront ici avec le classement et les scores détaillés.",
    gamePlural: "parties",
    gameSingular: "partie",
    playersPlural: "joueurs",
    playersSingular: "joueur",
    winnerLabel: "Vainqueur",
    pts: "pts",
    deleteHistoryTitle: "Supprimer définitivement ?",
    delete: "Supprimer",
    backToHome: "Retour à l'accueil",
    back: "Retour",
    gameTitleLabel: "Nom du jeu / Titre de la partie",
    gameTitlePlaceholder: "Ex: Scrabble, Belote, Uno, Monopoly...",
    numPlayersLabel: "Nombre de joueurs",
    playerSetupTitle: "Configuration des joueurs",
    maxPlayersDesc: "Maximum 12 joueurs",
    playerIndexLabel: "Joueur",
    startGameBtn: "Démarrer la partie",
    activeSessionHeader: "Suivi actif",
    chartsBtn: "Graphique",
    saveBtn: "Enregistrer",
    resetScoresBtn: "Réinitialiser les scores",
    saveAndFinishBtn: "Enregistrer & Terminer la partie",
    resetConfirmTitle: "Réinitialiser les scores ?",
    resetConfirmDesc: "Tous les scores de cette partie seront remis à 0. Cette action est irréversible.",
    yesReset: "Oui, réinitialiser",
    finishConfirmTitle: "Terminer la partie ?",
    finishConfirmDesc: "La partie sera enregistrée dans votre historique avec le classement final. Vous pourrez revoir les scores et les graphiques à tout moment.",
    predictedRanking: "Classement final prévisionnel",
    keepPlaying: "Continuer à jouer",
    yesSave: "Oui, enregistrer",
    scoreChartTitle: "Graphique des scores",
    archivedBadge: "Archivée",
    scoreComparison: "Comparatif des scores",
    zeroLineLabel: "Axe de référence à 0",
    scoreLogTitle: "Journal des scores",
    noHistoryYet: "Aucun historique de points pour le moment.",
    scoredLabel: "a marqué",
    totalLabel: "Total",
    activeBadge: "En cours",
    madeWithElegance: "Fait avec élégance",
    validateBtn: "Valider",
    manualEntryPlaceholder: "Saisie manuelle ex: +15, -8",
    copied: "Copié !",
    sessionStartedWith: "Session commencée avec {count} joueurs",
    system: "Système",
    resetLog: "Réinitialisation",
    copyright: "Suivi de Scores © {year} • Fait avec élégance",
  },
  es: {
    appName: "Control de Puntuación",
    appDesc: "Gestiona fácilmente las puntuaciones de tus juegos de mesa favoritos en tiempo real con gráficos interactivos e historial persistente.",
    newGame: "Nueva partida",
    activeGame: "Partida en curso",
    abandon: "Abandonar",
    resume: "Reanudar",
    confirmAbandonTitle: "¿Estás seguro de que quieres abandonar esta partida?",
    confirmAbandonDesc: "Se perderán las puntuaciones actuales.",
    cancel: "Cancelar",
    yesAbandon: "Sí, abandonar",
    historyTitle: "Historial de partidas terminadas",
    historyEmpty: "No hay partidas registradas",
    historyEmptyDesc: "Las partidas terminadas aparecerán aquí con la clasificación y puntuaciones detalladas.",
    gamePlural: "partidas",
    gameSingular: "partida",
    playersPlural: "jugadores",
    playersSingular: "jugador",
    winnerLabel: "Ganador",
    pts: "pts",
    deleteHistoryTitle: "¿Eliminar permanentemente?",
    delete: "Eliminar",
    backToHome: "Volver al inicio",
    back: "Volver",
    gameTitleLabel: "Nombre del juego / Título de la partida",
    gameTitlePlaceholder: "Ej: Scrabble, Uno, Monopoly...",
    numPlayersLabel: "Número de jugadores",
    playerSetupTitle: "Configuración de jugadores",
    maxPlayersDesc: "Máximo 12 jugadores",
    playerIndexLabel: "Jugador",
    startGameBtn: "Comenzar partida",
    activeSessionHeader: "Seguimiento activo",
    chartsBtn: "Gráfico",
    saveBtn: "Guardar",
    resetScoresBtn: "Restablecer puntuaciones",
    saveAndFinishBtn: "Guardar y finalizar partida",
    resetConfirmTitle: "¿Restablecer puntuaciones?",
    resetConfirmDesc: "Todas las puntuaciones de esta partida se restablecerán a 0. Esta acción no se puede deshacer.",
    yesReset: "Sí, restablecer",
    finishConfirmTitle: "¿Finalizar la partida?",
    finishConfirmDesc: "La partida se guardará en tu historial con la clasificación final. Podrás revisar las puntuaciones y gráficos de progreso en cualquier momento.",
    predictedRanking: "Clasificación final prevista",
    keepPlaying: "Seguir jugando",
    yesSave: "Sí, guardar",
    scoreChartTitle: "Gráfico de puntuaciones",
    archivedBadge: "Archivada",
    scoreComparison: "Comparación de puntuaciones",
    zeroLineLabel: "Línea de referencia en 0",
    scoreLogTitle: "Registro de puntuaciones",
    noHistoryYet: "Aún no hay historial de puntuaciones.",
    scoredLabel: "anotó",
    totalLabel: "Total",
    activeBadge: "En curso",
    madeWithElegance: "Hecho con elegancia",
    validateBtn: "Validar",
    manualEntryPlaceholder: "Entrada manual ej: +15, -8",
    copied: "¡Copiado!",
    sessionStartedWith: "Sesión iniciada con {count} jugadores",
    system: "Sistema",
    resetLog: "Restablecimiento",
    copyright: "Control de Puntuación © {year} • Hecho con elegancia",
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('score_tracker_lang');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('score_tracker_lang', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
