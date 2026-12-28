import { addDaysToTimestamp } from "../utils";
import { dummyData } from "./dummyData";
import type { CardData, Deck, UserData } from "./schemas";

function createDefaultData() {
    return { decks: [] };
}

function cardLevelToDays(level: number) {
    const map = [1, 2, 4, 8, 16, 32, 64];
    return map[level];
}

export default class DataManager {
    static instance: DataManager | undefined;
    localKey = "flippy";
    cache: UserData = dummyData;
    constructor() {
        // singleton
        if (DataManager.instance) {
            return DataManager.instance;
        }
        DataManager.instance = this;
        // load data or init data
        // const rawLoad = localStorage.getItem(this.localKey);
        // if (rawLoad) {
        //   this.cache = JSON.parse(rawLoad) as UserData;
        // } else {
        //   this.saveToLocal();
        // }
    }
    // local storage
    saveToLocal() {
        localStorage.setItem(this.localKey, JSON.stringify(this.cache));
    }
    // create read and update
    readAllDecks() {
        return this.cache.decks;
    }
    readDeck(id: string) {
        const allDecks = this.cache.decks;
        for (let index = 0; index < allDecks.length; index++) {
            const deck = allDecks[index];
            if (deck.id === id) {
                return deck;
            }
        }
        return null;
    }
    createDeck(name: string) {
        const newDeck = { id: crypto.randomUUID(), name, cards: [] };
        this.cache.decks.push(newDeck);
        return newDeck;
    }
    deleteDeck(id: string) {
        const decks = this.cache.decks.filter((deck) => {
            return deck.id !== id;
        });
        this.saveToLocal();
    }
    updateDeck(id: string, change: { name?: string }) {
        const changeKeys = Object.keys(change);
        changeKeys.forEach((key) => {
            (this.cache.decks.find((deckData) => deckData.id === id) as any)[
                key
            ] = (change as any)[key];
        });
        this.saveToLocal();
    }
    // ---
    getCardsInQueue() {
        const queue: Array<CardData> = [];
        this.cache.decks.forEach((deck) => {
            deck.cards.forEach((card) => {
                const deadlineToBeInQueue = addDaysToTimestamp(
                    cardLevelToDays(card.level),
                    card.lastInteracted ?? 0,
                );
                if (Date.now() > deadlineToBeInQueue) {
                    queue.push(card);
                }
            });
        });
        return queue;
    }
}
