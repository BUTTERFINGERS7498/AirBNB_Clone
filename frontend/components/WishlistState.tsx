"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { addWishlistItem, createWishlist, fetchWishlists, removeWishlistItem } from "@/lib/api";
import { actingUserId } from "@/lib/session";
import type { WishlistSummary } from "@/lib/types";

type WishlistApi = {
  lists: WishlistSummary[];
  saved: (listingId: number) => boolean;
  toggle: (wishlistId: number, listingId: number, on: boolean) => Promise<void>;
  create: (name: string, listingId?: number) => Promise<WishlistSummary>;
};

const WishlistContext = createContext<WishlistApi | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [lists, setLists] = useState<WishlistSummary[]>([]);

  const reload = useCallback(async () => {
    setLists(await fetchWishlists(actingUserId()));
  }, []);

  useEffect(() => {
    let alive = true;
    fetchWishlists(actingUserId())
      .then((next) => {
        if (alive) setLists(next);
      })
      .catch(() => {
        if (alive) setLists([]);
      });
    return () => {
      alive = false;
    };
  }, [pathname]);

  const value: WishlistApi = {
    lists,
    saved: (listingId) => lists.some((list) => list.listing_ids.includes(listingId)),
    toggle: async (wishlistId, listingId, on) => {
      const userId = actingUserId();
      if (on) await addWishlistItem(wishlistId, listingId, userId);
      else await removeWishlistItem(wishlistId, listingId, userId);
      await reload();
    },
    create: async (name, listingId) => {
      const created = await createWishlist({ name, listingId, userId: actingUserId() });
      await reload();
      return created;
    },
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlists() {
  const value = useContext(WishlistContext);
  if (!value) throw new Error("WishlistProvider is missing");
  return value;
}
