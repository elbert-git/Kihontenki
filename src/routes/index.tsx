import { createFileRoute, useNavigate } from "@tanstack/react-router";
import "../styles/homepage.css";
import { MyButton } from "../components/MyButton";
import DataManager from "../data/dataManager";
import { CardFan } from "../components/card";
import { AddCardIcon } from "../components/AddCardIcon";

export const Route = createFileRoute("/")({
    component: RouteComponent,
});

function MainSection() {
    const nav = useNavigate();
    const dm = new DataManager();
    // get queue but limit it
    const queue = dm.getCardsInQueue();
    return (
        <div className="main-section">
            <div className="left-panel" style={{ padding: "1rem" }}>
                <CardFan cards={queue} cardLimit={5}></CardFan>
            </div>
            <div className="right-panel">
                <div className="top">
                    <div className="cards-left">{queue.length} cards</div>
                    <p>in Queue</p>
                </div>
                <MyButton
                    onClick={() => {
                        nav({ to: "/quiz" });
                    }}
                >
                    Quiz
                </MyButton>
            </div>
        </div>
    );
}

function DeckLibrary() {
    const nav = useNavigate();
    const dm = new DataManager();
    const decks = dm.readAllDecks();
    return (
        <div className="deck-library-root">
            <h1>Decks</h1>
            <div className="deck-grid">
                {decks.map((deck) => {
                    return (
                        <div
                            className="deck-cell interactive"
                            key={deck.id}
                            onClick={() => {
                                nav({ to: "/deck/" + deck.id });
                            }}
                        >
                            <div className="fan-container">
                                <CardFan
                                    cards={deck.cards}
                                    cardLimit={3}
                                ></CardFan>
                            </div>
                            <h3>{deck.name}</h3>
                        </div>
                    );
                })}
                <AddCardIcon
                    text="Add Deck"
                    onClick={() => {
                        const newDeck = dm.createDeck("new deck");
                        nav({ to: "/deck/" + newDeck.id });
                    }}
                />
            </div>
        </div>
    );
}

function RouteComponent() {
    return (
        <div className="homepage-root">
            <MainSection></MainSection>
            <DeckLibrary></DeckLibrary>
        </div>
    );
}
