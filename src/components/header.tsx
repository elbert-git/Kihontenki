import { useNavigate } from "@tanstack/react-router";
import "../styles/header.css";

function Hamburger() {
    const strokeWidth = 5;
    return (
        <svg
            width="100%"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M3.49998 6H28.5"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                stroke="black"
            />
            <path
                d="M3.49998 16H28.5"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                stroke="black"
            />
            <path
                d="M3.49998 26H28.5"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                stroke="black"
            />
        </svg>
    );
}

export default function Header() {
    const nav = useNavigate();
    return (
        <div className="header-root">
            <img
                src="/Logo.png"
                onClick={() => {
                    nav({ to: "/" });
                }}
            />
            <button className="interactive">
                <Hamburger></Hamburger>
            </button>
        </div>
    );
}
