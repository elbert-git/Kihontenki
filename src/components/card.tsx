import {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    type CSSProperties,
} from "react";
import type { CardData } from "../data/schemas";

export function Card(props: { front: string; back: string; width?: string }) {
    const [flipped, setFlipped] = useState(false);
    useEffect(() => {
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

export function CardFan(props: { cards: Array<CardData>; cardLimit?: number }) {
    // limit cards
    const cardLimit = props.cardLimit ?? Infinity;
    const cardsUnderLimit = props.cards.filter((c, i) => {
        return i < cardLimit;
    });
    // calculate spaceing
    const [width, setWidth] = useState(1);
    const rootReference = useRef<HTMLDivElement | null>(null);
    // til this runs before elements render
    useLayoutEffect(() => {
        setWidth(rootReference.current ? rootReference.current.clientWidth : 1);
    }, []);
    const length = props.cards.length;
    const distance = width * (5 / 100);
    const leftDistanceMultiplier = Math.floor(length / 2);
    const leftMaxDistance = -distance * leftDistanceMultiplier;
    return (
        <div className="card-fan-root" ref={rootReference}>
            {cardsUnderLimit.map((cardData, i) => {
                const leftPosition = leftMaxDistance + distance * i;
                return (
                    <div
                        className="card-holder"
                        style={{
                            transform: `translateX(calc(-50% + ${leftPosition}px))`,
                        }}
                        key={cardData.id}
                    >
                        <Card
                            front={cardData.front}
                            back={cardData.back}
                            key={cardData.id}
                        ></Card>
                    </div>
                );
            })}
        </div>
    );
}
