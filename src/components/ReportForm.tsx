import { useState } from "react";
import { Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ItemCard } from "@/components/ItemCard";
import { SummaryPanel } from "@/components/SummaryPanel";
import { useInventory } from "@/hooks/useInventory";
import { sendDiscordReport } from "@/services/discordService";

export function ReportForm() {
  const [nickname, setNickname] = useState("");
  const [staticId, setStaticId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  
  const {
    items,
    increment,
    decrement,
    updateQuantity,
    resetAll,
    totalItems,
    totalMaterials,
    activeItems,
  } = useInventory();

  const validateStaticId = (value: string) => {
    return /^#\d+$/.test(value);
  };

  const handleStaticIdChange = (value: string) => {
    // Auto-add # if not present
    if (value && !value.startsWith("#")) {
      value = "#" + value;
    }
    setStaticId(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nickname.trim()) {
      toast({
        title: "Помилка",
        description: "Введіть нік у грі",
        variant: "destructive",
      });
      return;
    }

    if (!validateStaticId(staticId)) {
      toast({
        title: "Помилка",
        description: "Невірний формат Static ID (приклад: #12345)",
        variant: "destructive",
      });
      return;
    }

    if (activeItems.length === 0) {
      toast({
        title: "Помилка",
        description: "Виберіть хоча б один предмет",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await sendDiscordReport({
        nickname: nickname.trim(),
        staticId,
        items: activeItems.map((entry) => ({
          name: entry.item.name,
          quantity: entry.quantity,
          materialsPerItem: entry.item.materialsPerItem,
        })),
      });

      toast({
        title: "Успішно!",
        description: "Звіт відправлено до Discord",
      });

      // Reset form
      setNickname("");
      setStaticId("");
      resetAll();
    } catch (error: any) {
      console.error("Error submitting report:", error);
      toast({
        title: "Помилка",
        description: error.message || "Не вдалося відправити звіт",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Player info section */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="font-display text-xl font-semibold text-foreground mb-6">
          👤 Інформація про гравця
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="nickname" className="text-foreground font-medium">
              Нік у грі
            </Label>
            <Input
              id="nickname"
              placeholder="Введіть ваш нік"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="bg-secondary border-border h-12 text-lg"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="staticId" className="text-foreground font-medium">
              Static ID
            </Label>
            <Input
              id="staticId"
              placeholder="#12345"
              value={staticId}
              onChange={(e) => handleStaticIdChange(e.target.value)}
              className="bg-secondary border-border h-12 text-lg font-mono"
            />
          </div>
        </div>
      </div>

      {/* Items section */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="font-display text-xl font-semibold text-foreground mb-6">
          🎒 Вибір предметів
        </h2>
        
        <div className="space-y-4">
          {items.map((entry) => (
            <ItemCard
              key={entry.item.id}
              entry={entry}
              onIncrement={increment}
              onDecrement={decrement}
              onQuantityChange={updateQuantity}
            />
          ))}
        </div>
      </div>

      {/* Summary section */}
      <SummaryPanel totalItems={totalItems} totalMaterials={totalMaterials} />

      {/* Submit button */}
      <Button
        type="submit"
        size="lg"
        className="w-full h-14 text-lg font-display font-semibold bg-primary hover:bg-primary/90 text-primary-foreground"
        disabled={isSubmitting || activeItems.length === 0}
      >
        {isSubmitting ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Відправляємо...
          </>
        ) : (
          <>
            <Send className="mr-2 h-5 w-5" />
            Відправити звіт
          </>
        )}
      </Button>
    </form>
  );
}
