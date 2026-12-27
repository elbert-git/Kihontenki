import { useNavigate } from "@tanstack/react-router";
import type { MouseEventHandler } from "react";

export function AddCardIcon(props: {
    text: string;
    onClick: MouseEventHandler;
}) {
    const nav = useNavigate();
    return (
        <div
            className="deck-cell interactive add-deck-button"
            onClick={props.onClick}
        >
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
            <h3>{props.text}</h3>
        </div>
    );
}
