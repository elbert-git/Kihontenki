import { useEffect, useRef } from "react";
import DataManager from "../data/dataManager";
import { MyButton } from "./MyButton";

export function CardEditor(props: { deckId: string; cardId: string }) {
    // get data
    const dm = new DataManager();
    const deckData = dm.readDeck(props.deckId);
    const cardData = deckData!.cards.find((d) => d.id == props.cardId);
    // refs
    const frontInput = useRef<HTMLInputElement>(null);
    const backIput = useRef<HTMLInputElement>(null);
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
    return (
        <div className="card-editor-root">
            <h1>Front</h1>
            <input
                className="input drop-shadow"
                type="textarea"
                ref={frontInput}
            />
            <h1>Back</h1>
            <input
                className="input drop-shadow"
                type="textarea"
                ref={backIput}
            />
            <MyButton className="save-button">Save</MyButton>
        </div>
    );
}
