import {
    type ReactNode,
    type MouseEventHandler,
    useState,
    useEffect,
    type CSSProperties,
} from "react";

export function MyButton(props: {
    children: ReactNode;
    className?: string;
    fillWidth?: boolean;
    onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
    const style: CSSProperties = {
        width: props.fillWidth ? "100%" : "",
    };
    const clickFunc =
        props.onClick ??
        (() => {
            console.log("clicked");
        });
    return (
        <button
            style={style}
            className={`my-button interactive drop-shadow ${props.className}`}
            onClick={clickFunc}
        >
            {props.children}
        </button>
    );
}

export function MyDangerousButton(props: {
    children: ReactNode;
    className?: string;
    fillWidth?: boolean;
    onConfirmed?: Function;
}) {
    const defaultMax = 4;
    const [count, setCount] = useState(defaultMax);
    const clicked = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    };
    useEffect(() => {
        if (count == 0) {
            props.onConfirmed
                ? props.onConfirmed()
                : () => {
                      console.log("triggerred danger");
                  };
        }
    }, [count]);
    const style: CSSProperties = {
        width: props.fillWidth ? "100%" : "",
    };
    return (
        <button
            style={style}
            className={`my-dangerous-button interactive drop-shadow ${props.className}`}
            onClick={clicked}
        >
            {count == defaultMax ? props.children : `Press ${count} more times`}
        </button>
    );
}
