import { StrictMode } from "react";
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CookiesProvider } from "react-cookie";

const root = document.getElementById("root");

if (root) {
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <CookiesProvider>
        <App />
      </CookiesProvider>
    </React.StrictMode>
  );
} else {
  console.error("❌Root element not found. App failed to render.");
}
