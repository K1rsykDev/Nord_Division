import { Package, Layers } from "lucide-react";

interface SummaryPanelProps {
  totalItems: number;
  totalMaterials: number;
}

export function SummaryPanel({ totalItems, totalMaterials }: SummaryPanelProps) {
  return (
    <div className="rounded-lg border border-primary/30 bg-card p-6 box-glow">
      <h3 className="font-display text-lg font-semibold text-foreground mb-4">
        📊 Підсумок
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary">
            <Package className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Предметів</p>
            <p className="font-display text-2xl font-bold text-foreground text-glow">
              {totalItems}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20 text-accent">
            <Layers className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Матеріалів</p>
            <p className="font-display text-2xl font-bold text-foreground text-glow-blue">
              {totalMaterials}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
