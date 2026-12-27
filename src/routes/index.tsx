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
  // get queue but limit to 7
  const queue = dm.getCardsInQueue().filter((e, i) => {
    return i < 7;
  });
  console.log(queue);
  return (
    <div className="main-section">
      <div className="left-panel" style={{ padding: "1rem" }}>
        <CardFan cards={queue}></CardFan>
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

function RouteComponent() {
  return (
    <div className="homepage-root">
      <MainSection></MainSection>
    </div>
  );
}
