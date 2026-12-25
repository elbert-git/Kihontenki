import { createFileRoute } from "@tanstack/react-router";
import "../styles/homepage.css";
import { MyButton } from "../components/MyButton";
import { Card } from "../components/card";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function CardFan() {}

function MainSection() {
  return (
    <div className="main-section">
      <div className="left-panel" style={{ padding: "1rem" }}>
        <Card front="<h1>Hello</h1>" back="<h1>World!</h1>"></Card>
      </div>
      <div className="right-panel">
        <div className="top">
          <div className="cards-left">{68} cards</div>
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
