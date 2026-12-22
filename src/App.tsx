import { useEffect, useState } from "react";
import { Toaster } from "sonner";
import { EnglishApp } from "@/components/ingilizce/english-app";
import {
  getDocumentResolvedTheme,
  subscribeResolvedTheme,
  type ResolvedTheme,
} from "@/lib/ingilizce/theme";

export default function App() {
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    getDocumentResolvedTheme()
  );

  useEffect(() => {
    setResolvedTheme(getDocumentResolvedTheme());
    return subscribeResolvedTheme(setResolvedTheme);
  }, []);

  return (
    <div className="flex h-[100dvh] w-full flex-col overflow-hidden bg-background text-foreground">
      <main id="main-content" className="min-h-0 flex-1 overflow-hidden">
        <EnglishApp />
      </main>
      <Toaster
        position="top-center"
        offset={{ top: 72 }}
        mobileOffset={{ top: 64 }}
        richColors
        theme={resolvedTheme}
        toastOptions={{
          className:
            "rounded-2xl bg-card/95 md:backdrop-blur-xl shadow-lg border border-border/70",
        }}
      />
    </div>
  );
}
