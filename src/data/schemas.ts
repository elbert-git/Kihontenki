export type Card = {
  id: string;
  front: string;
  back: string;
  lastInteracted?: EpochTimeStamp;
  level: Number;
};

export type Deck = {
  id: string;
  cards: Array<Card>;
  name: string;
};

export type UserData = {
  decks: Array<Deck>;
};
