import { useState, useCallback } from "react";
import { InventoryItem, INVENTORY_ITEMS } from "@/data/inventoryItems";

export interface ItemQuantity {
  item: InventoryItem;
  quantity: number;
}

export function useInventory() {
  const [items, setItems] = useState<ItemQuantity[]>(
    INVENTORY_ITEMS.map((item) => ({ item, quantity: 0 }))
  );

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId
          ? { ...entry, quantity: Math.max(0, quantity) }
          : entry
      )
    );
  }, []);

  const increment = useCallback((itemId: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId
          ? { ...entry, quantity: entry.quantity + 1 }
          : entry
      )
    );
  }, []);

  const decrement = useCallback((itemId: string) => {
    setItems((prev) =>
      prev.map((entry) =>
        entry.item.id === itemId
          ? { ...entry, quantity: Math.max(0, entry.quantity - 1) }
          : entry
      )
    );
  }, []);

  const resetAll = useCallback(() => {
    setItems(INVENTORY_ITEMS.map((item) => ({ item, quantity: 0 })));
  }, []);

  const totalItems = items.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalMaterials = items.reduce(
    (sum, entry) => sum + entry.quantity * entry.item.materialsPerItem,
    0
  );

  const activeItems = items.filter((entry) => entry.quantity > 0);

  return {
    items,
    updateQuantity,
    increment,
    decrement,
    resetAll,
    totalItems,
    totalMaterials,
    activeItems,
  };
}
