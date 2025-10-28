import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/HomePage.css"; // global-ish styling

const rootEl = document.getElementById("root");
createRoot(rootEl).render(<App />);
