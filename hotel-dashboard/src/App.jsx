import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import ThemeProviderWrapper from "./context/ThemeContext";
import "./styles/global.css";

export default function App() {
  return (
    <ThemeProviderWrapper>
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </ThemeProviderWrapper>
  );
}