import { createFileRoute } from "@tanstack/react-router";
import DataManager from "../../data/dataManager";
import { useEffect, useRef } from "react";
import "../../styles/cardPage.css";
import { CardEditor } from "../../components/cardEditor";

export const Route = createFileRoute("/deck/$id_/$cardId")({
    component: RouteComponent,
});

function RouteComponent() {
    const params = Route.useParams();
    return (
        <div className="card-page-root">
            <CardEditor deckId={params.id} cardId={params.cardId}></CardEditor>
        </div>
    );
}
