import { useEffect, useRef, type TextareaHTMLAttributes } from "react";
import DataManager from "../data/dataManager";
import { MyButton, MyDangerousButton } from "./MyButton";
import { useNavigate } from "@tanstack/react-router";

export function CardEditor(props: { deckId: string; cardId: string }) {
    // get data
    const dm = new DataManager();
    const deckData = dm.readDeck(props.deckId);
    const cardData = deckData!.cards.find((d) => d.id == props.cardId);
    // refs
    const frontInput = useRef<HTMLTextAreaElement>(null);
    const backIput = useRef<HTMLTextAreaElement>(null);
    const nav = useNavigate();
    // use effect
    useEffect(() => {
        if (frontInput.current && backIput.current) {
            // set starting value
            frontInput.current.value = cardData!.front;
            backIput.current.value = cardData!.back;
            // callbacks
            const saveCardData = (e: Event) => {};
            frontInput.current.addEventListener("change", saveCardData);
            backIput.current.addEventListener("change", saveCardData);
            return () => {
                if (frontInput.current && backIput.current) {
                    frontInput.current!.removeEventListener(
                        "change",
                        saveCardData,
                    );
                    backIput.current!.removeEventListener(
                        "change",
                        saveCardData,
                    );
                }
            };
        }
    }, []);
    // callbacks
    const onDeleteButtonClicked = () => {
        dm.deleteCardInDeck(props.deckId, props.cardId);
        nav({ to: `/deck/${props.deckId}` });
    };
    const onSaveButtonClicked = () => {
        dm.updateCardContentInDeck(
            props.deckId,
            props.cardId,
            frontInput.current!.value,
            backIput.current!.value,
        );
        nav({ to: `/deck/${props.deckId}` });
    };
    return (
        <div className="card-editor-root">
            <h1>Front</h1>
            <textarea className="input drop-shadow" ref={frontInput} />
            <h1>Back</h1>
            <textarea className="input drop-shadow" ref={backIput} />
            <MyButton className="save-button" onClick={onSaveButtonClicked}>
                Save & Return
            </MyButton>
            <MyDangerousButton
                className="delete-button"
                onConfirmed={onDeleteButtonClicked}
            >
                Delete
            </MyDangerousButton>
        </div>
    );
}
