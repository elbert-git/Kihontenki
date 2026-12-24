import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

// import tastack stuff
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import DataManager from "./data/dataManager";

// create router
const router = createRouter({ routeTree });
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

// start data manager
const dataManager = new DataManager();

// start react render
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
