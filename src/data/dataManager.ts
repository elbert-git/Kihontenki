import { addDaysToTimestamp } from "../utils";
import { dummyData } from "./dummyData";
import type { CardData, UserData } from "./schemas";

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
    cache: UserData = createDefaultData();
    constructor() {
        // singleton
        if (DataManager.instance) {
            return DataManager.instance;
        }
        DataManager.instance = this;
        // load data or init data
        const rawLoad = localStorage.getItem(this.localKey);
        if (rawLoad) {
            this.cache = JSON.parse(rawLoad) as UserData;
            this.saveToLocal();
        } else {
            this.saveToLocal();
        }
    }
    // ------------------------------------------- local storage
    saveToLocal() {
        localStorage.setItem(this.localKey, JSON.stringify(this.cache));
    }
    // simple cruds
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
        this.saveToLocal();
        return newDeck;
    }
    deleteDeck(id: string) {
        const decks = this.cache.decks.filter((deck) => {
            console.log("matching", deck.id != id);
            return deck.id != id;
        });
        this.cache.decks = decks;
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
    // ------------------------------------------- specific features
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
    addCardToDeck(id: string) {
        this.cache.decks
            .find((d) => d.id == id)!
            .cards.push({
                front: "",
                back: "",
                id: crypto.randomUUID(),
                level: 1,
            });
        this.saveToLocal();
    }
    deleteCardInDeck(deckId: string, cardId: string) {
        const deckData = this.cache.decks.find((d) => d.id == deckId)!;
        deckData.cards = deckData.cards.filter((c) => c.id != cardId);
        this.saveToLocal();
    }
    updateCardContentInDeck(
        deckId: string,
        cardId: string,
        cardFront: string,
        cardBack: string,
    ) {
        const deckData = this.cache.decks.find((d) => d.id == deckId)!;
        const cardData = deckData.cards.find((c) => c.id == cardId)!;
        cardData.front = cardFront;
        cardData.back = cardBack;
        this.saveToLocal();
    }
    // ------------------------------------- dev methods
    dev_replaceWithDummyData() {
        this.cache = dummyData;
        this.saveToLocal();
    }
    dev_clearUserData() {
        localStorage.clear();
        this.cache = createDefaultData();
    }
}
