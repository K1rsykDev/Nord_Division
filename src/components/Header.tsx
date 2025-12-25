import { Shield } from "lucide-react";

export function Header() {
  return (
    <header className="relative overflow-hidden border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="relative container mx-auto px-4 py-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary box-glow">
              <Shield className="h-7 w-7" />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground text-glow">
              NORD DIVISION
            </h1>
          </div>
          <p className="text-muted-foreground text-lg font-medium">
            Звіт складу — Видача предметів
          </p>
        </div>
      </div>
    </header>
  );
}
