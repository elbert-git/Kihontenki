export type CardData = {
  id: string;
  front: string;
  back: string;
  lastInteracted?: number;
  level: number;
};

export type Deck = {
  id: string;
  cards: Array<CardData>;
  name: string;
};

export type UserData = {
  decks: Array<Deck>;
};
