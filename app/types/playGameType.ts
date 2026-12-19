import type { Category } from "~/data/WORD_BANK";

export type Difficulty = "راحت" | "معمولی" | "سخت"

export type WordBank = {
  id: number;
  text: string;
  category: string;
  difficulty: Difficulty;
};

export type PlayGameStore = {
  selectCategory: Category | null;
  setSelectedCategory: (value: Category | null) => void;
  selectDifficulty: Difficulty | null;
  setDifficulty: (difficulty: Difficulty | null) => void;
  words: WordBank[];
  currentTeamIndex: number;
  setCurrentTeam: (value: number) => void;
  currentRound: number;
  setCurrentRound: (value: number) => void;
  playerChoice: number;
  setPlayerChoice: (value: number) => void;
  wordIndex: number;
  setWordIndex: (value: number) => void;
  gameStarted: boolean;
  setGameStarted: (value: boolean) => void;
  gameTime: number;
  setGameTime: (value: number | ((previousTime: number) => number)) => void;
  nextWord: () => void;
  playAgain: () => void;
};
