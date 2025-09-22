import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { ThemeProvider } from "./components/theme-provider";
import { AuthProvider } from "./context/AuthContext";
import "./index.css";

// Create router from the generated route tree
const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
    <ThemeProvider defaultTheme="light" storageKey="headlinely-theme">
      <RouterProvider router={router} />
    </ThemeProvider>
    </AuthProvider>
  </StrictMode>
);
