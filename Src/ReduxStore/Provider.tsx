
"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { store } from "./store";

export default function StoreProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem("wishlist");

      if (savedWishlist) {
        const items = JSON.parse(savedWishlist);

        if (Array.isArray(items)) {
          store.dispatch({
            type: "wishlist/loadWishlist",
            payload: items,
          });
        }
      }
    } catch (error) {
      console.error("Wishlist loading failed:", error);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    const saveWishlist = () => {
      const items = store.getState().wishlist.items;

      localStorage.setItem("wishlist", JSON.stringify(items));
    };

    const unsubscribe = store.subscribe(saveWishlist);

    return unsubscribe;
  }, [isLoaded]);

  if (!isLoaded) return null;

  return <Provider store={store}>{children}</Provider>;
}
