import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import App from "./App.tsx";
import "./index.css";

if (typeof window !== "undefined" && "serviceWorker" in navigator) {
  registerSW({
    immediate: true,
    onRegisterError() {
      // Desteklenmeyen veya kısıtlı iframe ortamlarında sessiz geçilir.
    },
  });
}

createRoot(document.getElementById("root")!).render(<App />);
