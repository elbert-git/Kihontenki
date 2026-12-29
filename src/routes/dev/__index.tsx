import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { MyButton } from "../../components/MyButton";
import DataManager from "../../data/dataManager";

export const Route = createFileRoute("/dev/__index")({
    component: RouteComponent,
});

function RouteComponent() {
    const dm = new DataManager();
    const nav = useNavigate();
    return (
        <div>
            <MyButton
                onClick={() => {
                    dm.dev_replaceWithDummyData();
                    nav({ to: "/" });
                }}
            >
                Replace with Dummy Data
            </MyButton>
            <MyButton
                onClick={() => {
                    dm.dev_clearUserData();
                    nav({ to: "/" });
                }}
            >
                Clear user Data
            </MyButton>
        </div>
    );
}
