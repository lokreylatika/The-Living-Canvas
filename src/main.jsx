import { BrowserRouter } from "react-router-dom";
import React from "react";
import ReactDOM from "react-dom/client";
import CartProvider from "./context/CartContext";
import App from "./App";
import SavedProjectsProvider from "./context/SavedProjectsContext";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <CartProvider>
      <SavedProjectsProvider>
      <App />
      </SavedProjectsProvider>
    </CartProvider>
  </BrowserRouter>
);
