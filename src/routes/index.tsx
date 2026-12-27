import { createFileRoute } from "@tanstack/react-router";
import "../styles/homepage.css";
import { MyButton } from "../components/MyButton";
import DataManager from "../data/dataManager";
import { CardFan } from "../components/card";

export const Route = createFileRoute("/")({
    component: RouteComponent,
});

function MainSection() {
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
                <MyButton>Quiz</MyButton>
            </div>
        </div>
    );
}

function DeckLibrary() {
    const dm = new DataManager();
    const decks = dm.readAllDecks();
    return (
        <div className="deck-library-root">
            <h1>Decks</h1>
            <div className="deck-grid">
                {decks.map((deck) => {
                    return (
                        <div className="deck-cell interactive">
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
                <div className="deck-cell interactive add-deck-button">
                    <div className="add-button">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </div>
                    <h3>Add Deck</h3>
                </div>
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
