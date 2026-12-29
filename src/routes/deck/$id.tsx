import { createFileRoute, useNavigate } from "@tanstack/react-router";
import DataManager from "../../data/dataManager";
import "../../styles/deckPage.css";
import { Card } from "../../components/card";
import { AddCardIcon } from "../../components/AddCardIcon";
import { useEffect, useRef, useState } from "react";
import { MyDangerousButton } from "../../components/MyButton";

export const Route = createFileRoute("/deck/$id")({
    component: RouteComponent,
});

function RouteComponent() {
    const { id } = Route.useParams();
    const dm = new DataManager();
    const deckData = dm.readDeck(id);
    const nav = useNavigate();
    // to force re-render
    const [dumbState, setDumbState] = useState(false);
    const forceReRender = () => {
        setDumbState(!dumbState);
    };

    // ref
    const titleInputRef = useRef<HTMLInputElement>(null);
    useEffect(() => {
        if (titleInputRef.current) {
            // set the value at first
            titleInputRef.current.value = deckData!.name;
            // the on change update the name
            const onChange = (e: Event) => {
                const newName = (e as any).target.value;
                dm.updateDeck(deckData!.id, { name: newName });
            };
            titleInputRef.current.addEventListener("change", onChange);
            return () => {
                titleInputRef.current?.removeEventListener("change", onChange);
            };
        }
    }, []);
    // callbacks
    const onDeleteButtonConfirmed = () => {
        dm.deleteDeck(id);
        nav({ to: "/" });
    };
    const onAddCardPressed = () => {
        dm.addCardToDeck(id);
        forceReRender();
    };

    return (
        <div className="deck-page-root">
            <input type="text" className="title-input" ref={titleInputRef} />
            <div className="card-grid">
                {deckData!.cards.map((card) => {
                    return (
                        <div
                            key={card.id}
                            className="card-cell interactive"
                            onClick={() => {
                                nav({ to: `/deck/${id}/${card.id}` });
                            }}
                        >
                            <Card front={card.front} back={card.back}></Card>
                            <p>todo: disable feat.</p>
                        </div>
                    );
                })}
                <div className="card-cell add-card-button">
                    <AddCardIcon
                        onClick={onAddCardPressed}
                        text="Add Card"
                    ></AddCardIcon>
                </div>
            </div>
            <MyDangerousButton
                className="delete-button"
                onConfirmed={onDeleteButtonConfirmed}
            >
                Delete Deck
            </MyDangerousButton>
        </div>
    );
}
