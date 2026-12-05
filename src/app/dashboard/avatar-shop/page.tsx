"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBag, Sparkles, Star, Crown, Loader2, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type AvatarItem = {
  id: string;
  name: string;
  description: string;
  category: string;
  emoji: string;
  price: number;
  rarity: "COMMON" | "RARE" | "EPIC" | "LEGENDARY";
  isDefault: boolean;
  owned: boolean;
  equipped: boolean;
};

type ShopData = {
  items: Record<string, AvatarItem[]>;
  totalXp: number;
};

const categories = [
  { key: "FRAME", label: "Frames" },
  { key: "BADGE", label: "Badges" },
  { key: "CHARACTER", label: "Characters" },
  { key: "BACKGROUND", label: "Backgrounds" },
];

const rarityConfig: Record<string, { border: string; bg: string; text: string; label: string; variant: "secondary" | "blue" | "purple" | "warning" }> = {
  COMMON: { border: "border-gray-300", bg: "bg-gray-50", text: "text-gray-600", label: "Common", variant: "secondary" },
  RARE: { border: "border-blue-400", bg: "bg-blue-50", text: "text-blue-700", label: "Rare", variant: "blue" },
  EPIC: { border: "border-purple-400", bg: "bg-purple-50", text: "text-purple-700", label: "Epic", variant: "purple" },
  LEGENDARY: { border: "border-amber-400", bg: "bg-amber-50", text: "text-amber-700", label: "Legendary", variant: "warning" },
};

const rarityIcon: Record<string, React.ReactNode> = {
  COMMON: <Star className="h-3 w-3" />,
  RARE: <Sparkles className="h-3 w-3" />,
  EPIC: <Sparkles className="h-3 w-3" />,
  LEGENDARY: <Crown className="h-3 w-3" />,
};

export default function AvatarShopPage() {
  const [data, setData] = useState<ShopData | null>(null);
  const [selectedCategory, setSelectedCategory] = useState("FRAME");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch("/api/avatar-shop");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  async function handlePurchase(itemId: string) {
    setActionLoading(itemId);
    try {
      const res = await fetch("/api/avatar-shop", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId }),
      });
      if (res.ok) {
        await fetchData();
      }
    } finally {
      setActionLoading(null);
    }
  }

  async function handleEquip(itemId: string, equip: boolean) {
    setActionLoading(itemId);
    try {
      const res = await fetch("/api/avatar-shop", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, equip }),
      });
      if (res.ok) {
        await fetchData();
      }
    } finally {
      setActionLoading(null);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-20 text-gray-500">
        Failed to load avatar shop.
      </div>
    );
  }

  const equippedItems = Object.values(data.items)
    .flat()
    .filter((item) => item.equipped);

  const currentItems = data.items[selectedCategory] ?? [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0f172a] flex items-center gap-2">
            <ShoppingBag className="h-7 w-7 text-blue-600" />
            Avatar Shop
          </h1>
          <p className="text-gray-500 mt-1">Customise your avatar with XP you have earned</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2">
          <span className="text-lg">🪙</span>
          <span className="font-bold text-amber-700 text-lg">{data.totalXp.toLocaleString()} XP</span>
        </div>
      </div>

      {/* Equipped Preview */}
      {equippedItems.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Currently Equipped</h2>
            <div className="flex flex-wrap gap-3">
              {equippedItems.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-center gap-2 rounded-lg border-2 px-3 py-2",
                    rarityConfig[item.rarity].border,
                    rarityConfig[item.rarity].bg
                  )}
                >
                  <span className="text-xl">{item.emoji}</span>
                  <div>
                    <p className="text-sm font-medium text-[#0f172a]">{item.name}</p>
                    <p className="text-xs text-gray-500">{categories.find((c) => c.key === item.category)?.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => (
          <button
            key={cat.key}
            onClick={() => setSelectedCategory(cat.key)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer",
              selectedCategory === cat.key
                ? "bg-blue-600 text-white"
                : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {currentItems.map((item) => {
          const rarity = rarityConfig[item.rarity];
          const isLoading = actionLoading === item.id;

          return (
            <Card
              key={item.id}
              className={cn("border-2 transition-shadow hover:shadow-md", rarity.border)}
            >
              <CardContent className="p-4 flex flex-col items-center text-center gap-3">
                {/* Emoji display */}
                <div className={cn("w-20 h-20 rounded-xl flex items-center justify-center text-4xl", rarity.bg)}>
                  {item.emoji}
                </div>

                {/* Name & rarity */}
                <div>
                  <h3 className="font-semibold text-[#0f172a]">{item.name}</h3>
                  <Badge variant={rarity.variant} className="mt-1 gap-1">
                    {rarityIcon[item.rarity]}
                    {rarity.label}
                  </Badge>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>

                {/* Price */}
                <div className="flex items-center gap-1 text-sm font-semibold text-amber-700">
                  <span>🪙</span>
                  {item.price.toLocaleString()} XP
                </div>

                {/* Action button */}
                {item.equipped ? (
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-full"
                    disabled={isLoading}
                    onClick={() => handleEquip(item.id, false)}
                  >
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                    Unequip
                  </Button>
                ) : item.owned ? (
                  <Button
                    variant="primary"
                    size="sm"
                    className="w-full"
                    disabled={isLoading}
                    onClick={() => handleEquip(item.id, true)}
                  >
                    {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                    Equip
                  </Button>
                ) : (
                  <Button
                    variant={data.totalXp >= item.price ? "success" : "secondary"}
                    size="sm"
                    className="w-full"
                    disabled={isLoading || data.totalXp < item.price}
                    onClick={() => handlePurchase(item.id)}
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ShoppingBag className="h-4 w-4" />
                    )}
                    {data.totalXp >= item.price ? "Buy" : "Not enough XP"}
                  </Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {currentItems.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          No items available in this category yet.
        </div>
      )}
    </div>
  );
}
