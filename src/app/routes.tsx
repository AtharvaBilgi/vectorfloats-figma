import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { FloatScreen1 } from "./components/FloatScreen1";
import { FloatScreen2 } from "./components/FloatScreen2";
import { FloatScreen3 } from "./components/FloatScreen3";
import { FloatScreen4 } from "./components/FloatScreen4";
import { FloatScreen5 } from "./components/FloatScreen5";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true,          Component: FloatScreen1 },
      { path: "fatigue",      Component: FloatScreen2 },
      { path: "schedule",     Component: FloatScreen3 },
      { path: "sleep",        Component: FloatScreen4 },
      { path: "wind-down",    Component: FloatScreen5 },
    ],
  },
]);
