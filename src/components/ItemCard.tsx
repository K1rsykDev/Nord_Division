import { Minus, Plus, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ItemQuantity } from "@/hooks/useInventory";

interface ItemCardProps {
  entry: ItemQuantity;
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onQuantityChange: (id: string, quantity: number) => void;
}

export function ItemCard({ entry, onIncrement, onDecrement, onQuantityChange }: ItemCardProps) {
  const { item, quantity } = entry;
  const totalMaterials = quantity * item.materialsPerItem;
  const isActive = quantity > 0;

  return (
    <div
      className={`relative rounded-lg border p-4 transition-all duration-300 animate-slide-up ${
        isActive
          ? "border-primary/50 bg-card box-glow"
          : "border-border bg-card/50 hover:border-border/80"
      }`}
    >
      <div className="flex items-center gap-4">
        {/* Icon placeholder */}
        <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-secondary/50 text-muted-foreground">
          <Package className="h-7 w-7" />
        </div>

        {/* Item info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display text-lg font-semibold text-foreground truncate">
            {item.name}
          </h3>
          <p className="text-sm text-muted-foreground">
            {item.materialsPerItem} од. / шт.
          </p>
        </div>

        {/* Quantity controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            className="h-9 w-9 rounded-lg"
            onClick={() => onDecrement(item.id)}
            disabled={quantity === 0}
          >
            <Minus className="h-4 w-4" />
          </Button>
          
          <Input
            type="number"
            min="0"
            value={quantity}
            onChange={(e) => onQuantityChange(item.id, parseInt(e.target.value) || 0)}
            className="w-16 text-center font-display text-lg h-9 bg-secondary border-border"
          />
          
          <Button
            variant="secondary"
            size="icon"
            className="h-9 w-9 rounded-lg"
            onClick={() => onIncrement(item.id)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Materials total for this item */}
      {isActive && (
        <div className="mt-3 pt-3 border-t border-border/50">
          <p className="text-sm text-primary font-medium">
            Всього: <span className="text-glow">{totalMaterials} од.</span> матеріалів
          </p>
        </div>
      )}
    </div>
  );
}
