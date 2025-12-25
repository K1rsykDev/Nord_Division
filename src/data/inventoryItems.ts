export interface InventoryItem {
  id: string;
  name: string;
  materialsPerItem: number;
  icon?: string;
}

export const INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: "heavy-pistol",
    name: "Heavy Pistol",
    materialsPerItem: 75,
  },
  {
    id: "machine-pistol",
    name: "Machine Pistol",
    materialsPerItem: 200,
  },
  {
    id: "carbine-rifle",
    name: "Carbine Rifle",
    materialsPerItem: 150,
  },
  {
    id: "heavy-revolver",
    name: "Heavy Revolver",
    materialsPerItem: 200,
  },
  {
    id: "ammo-9mm",
    name: "Патрони 9mm (32 шт.)",
    materialsPerItem: 50,
  },
];
