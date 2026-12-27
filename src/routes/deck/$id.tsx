import { createFileRoute } from "@tanstack/react-router";
import DataManager from "../../data/dataManager";
import "../../styles/deckPage.css";
import { Card } from "../../components/card";
import { AddCardIcon } from "../../components/AddCardIcon";

export const Route = createFileRoute("/deck/$id")({
    component: RouteComponent,
});

function RouteComponent() {
    const { id } = Route.useParams();
    const dm = new DataManager();
    const deckData = dm.readDeck(id);
    return (
        <div className="deck-page-root">
            <h1>{deckData!.name}</h1>
            <div className="card-grid">
                {deckData!.cards.map((card) => {
                    return (
                        <div className="card-cell interactive">
                            <Card front={card.front} back={card.back}></Card>
                            <p>todo: disable feat.</p>
                        </div>
                    );
                })}
                <div className="card-cell add-card-button">
                    <AddCardIcon
                        onClick={() => {}}
                        text="Add Card"
                    ></AddCardIcon>
                </div>
            </div>
        </div>
    );
}
