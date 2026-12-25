import { useEffect, useState, type CSSProperties } from "react";

export function Card(props: { front: string; back: string; width?: string }) {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    console.log("s");
    const a = (e: any) => {
      if (e.key === "e") {
        setFlipped((flipped) => !flipped);
      }
    };
    window.addEventListener("keydown", a);
    return () => {
      window.removeEventListener("keydown", a);
    };
  }, []);
  const width = props.width ?? "100%";
  const style: CSSProperties = {
    transform: `rotateY(${flipped ? 180 : 0}deg)`,
    transition: "transform 0.8s cubic-bezier(0, 0.8, 0.2,1)",
  };
  return (
    <div className="drop-shadow" style={{ width: props.width ?? "80%" }}>
      <div className="card-root">
        <div className="card" style={style}>
          <div
            className="front-root"
            dangerouslySetInnerHTML={{ __html: props.front }}
          ></div>
          <div
            className="back-root"
            dangerouslySetInnerHTML={{ __html: props.back }}
          ></div>
        </div>
      </div>
    </div>
  );
}
