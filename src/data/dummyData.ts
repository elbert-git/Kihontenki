import { addDaysToTimestamp } from "../utils";
import type { UserData } from "./schemas";

export const dummyData: UserData = {
  decks: [
    {
      id: "idddd",
      name: "Deck 1",
      cards: [
        {
          front: "<h1>A deck 1</h1>",
          back: "<h1>Bback</h1>",
          id: "322",
          level: 1,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
        {
          front: "<h1>C</h1>",
          back: "<h1>Dback</h1>",
          id: "32sd2",
          level: 1,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
        {
          front: "<h1>E</h1>",
          back: "<h1>Fback</h1>",
          id: "3poijef22",
          level: 1,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
      ],
    },
    {
      id: "asdfff",
      name: "Deck 2",
      cards: [
        {
          front: "<h1>A</h1>",
          back: "<h1>Bback</h1>",
          id: "3pasdfpo22",
          level: 7,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
        {
          front: "<h1>C deck 2</h1>",
          back: "<h1>Dback</h1>",
          id: "32poasdf2",
          level: 1,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
        {
          front: "<h1>E</h1>",
          back: "<h1>Fback</h1>",
          id: "32asff2",
          level: 7,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
      ],
    },
    {
      id: "asdfiop",
      name: "Deck 3",
      cards: [
        {
          front: "<h1>A deck 3</h1>",
          back: "<h1>Bback</h1>",
          id: "32asdf2",
          level: 1,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
        {
          front: "<h1>C</h1>",
          back: "<h1>Dback</h1>",
          id: "32zcvfv2",
          level: 7,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
        {
          front: "<h1>E</h1>",
          back: "<h1>Fback</h1>",
          id: "3zxcvvv22",
          level: 7,
          lastInteracted: addDaysToTimestamp(-3, Date.now()),
        },
      ],
    },
  ],
};
