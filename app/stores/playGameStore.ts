import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PlayGameStore } from "~/types/playGameType";
import {  } from "module";
import { WORD_BANK } from "~/data/WORD_BANK";


export const usePlayGameStore = create<PlayGameStore>()(
  persist(
    (set) => ({
      words: WORD_BANK,
      currentTeamIndex: 0,
      currentRound: 0,
      playerChoice: 0,
      wordIndex: 0,
      gameStarted: false,
      gameTime: 0,
      selectCategory: null,
      setSelectedCategory: (value) => {
        set({ selectCategory: value });
      },
      selectDifficulty: null,
      setDifficulty: (value) => {
        set({ selectDifficulty: value });
      },

      setCurrentTeam: (value) => {
        set({ currentTeamIndex: value });
      },
      setCurrentRound: (value) => {
        set({ currentRound: value });
      },
      setPlayerChoice: (value) => {
        set({ playerChoice: value });
      },
      setWordIndex: (value) => {
        set({ wordIndex: value });
      },
      setGameStarted: (value) => {
        set({ gameStarted: value });
      },
      setGameTime: (value) => {
        set((state) => ({
          gameTime:
            typeof value === "function"
              ? (value as (prev: number) => number)(state.gameTime)
              : value,
        }));
      },
      nextWord: () => {
        set((state) => ({
          wordIndex: state.wordIndex + 1,
        }));
      },
      playAgain: () => {
        set((state) => ({
          currentTeamIndex: 0,
          currentRound: 0,
          gameStarted: false,
          gameTime: 0,
          wordIndex: state.wordIndex + 1,
          selectCategory: null,
          selectDifficulty: null,
        }));
      },
    }),
    {
      name: "Play Game Data",
      partialize: (state) => ({
        currentRound: state.currentRound,
        playerChoice: state.playerChoice,
        wordIndex: state.wordIndex,
        gameStarted: state.gameStarted,
        gameTime: state.gameTime,
      }),
    },
  ),
);
