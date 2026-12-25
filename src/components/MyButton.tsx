import type { ReactNode, MouseEventHandler } from "react";

export function MyButton(props: {
  children: ReactNode;
  className?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
}) {
  const clickFunc =
    props.onClick ??
    (() => {
      console.log("clicked");
    });
  return (
    <button
      className={`my-button interactive drop-shadow ${props.className}`}
      onClick={clickFunc}
    >
      {props.children}
    </button>
  );
}
