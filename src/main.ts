import "./styles/variables.css";
import "./styles/global.css";

import { startApp } from "./app/app";

const appRoot = document.querySelector<HTMLElement>("#app");

if (!appRoot) {
  throw new Error("Lunora application root was not found.");
}

startApp(appRoot);
