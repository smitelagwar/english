import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App.tsx";
import "./index.css";

if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  const startSW = () => {
    registerSW({
      immediate: true,
      onRegisterError() {
        // Desteklenmeyen veya kısıtlı iframe ortamlarında sessiz geçilir.
      },
    });
  };
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(startSW, { timeout: 2200 });
  } else {
    window.setTimeout(startSW, 1800);
  }
}

createRoot(document.getElementById("root")!).render(<App />);
