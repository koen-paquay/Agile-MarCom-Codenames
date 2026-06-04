export enum Team {
  RED = 'RED',
  BLUE = 'BLUE',
  NEUTRAL = 'NEUTRAL',
  ASSASSIN = 'ASSASSIN',
}

export interface CardData {
  id: number;
  word: string;
  type: Team;
  revealed: boolean;
}

export interface GameState {
  cards: CardData[];
  currentTurn: Team.RED | Team.BLUE;
  scores: {
    [Team.RED]: number;
    [Team.BLUE]: number;
  };
  winner: Team.RED | Team.BLUE | null;
  log: string[];
  startingTeam: Team.RED | Team.BLUE;
}

export const WORD_COUNT = 25;