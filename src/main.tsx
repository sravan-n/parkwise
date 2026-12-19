import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@/components/theme/theme-provider";
import AppInitializer from "./AppInitializer";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/toast";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error('Root element "#root" not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <Toaster>
      <ThemeProvider defaultTheme="system" storageKey="parkwise-theme">
        <BrowserRouter>
          <TooltipProvider>
            <AppInitializer>
              <App />
            </AppInitializer>
          </TooltipProvider>
        </BrowserRouter>
      </ThemeProvider>
    </Toaster>
  </StrictMode>,
);
