import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { AllContextProvider } from "./context/AllContext.js";
import "./index.css";
import { StrictMode } from "react";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AllContextProvider>
        <App />
      </AllContextProvider>
    </BrowserRouter>
  </StrictMode>
);
