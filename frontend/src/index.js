import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // ✅ Enables routing
import App from "./App";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    {/* ✅ Wrap App with BrowserRouter for routing to work */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
