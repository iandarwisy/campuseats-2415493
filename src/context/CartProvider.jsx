import { useCallback, useEffect, useMemo, useState } from "react";
import { CartContext } from "./cart-context.js";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { useAuth } from "../hooks/useAuth.js";
import {
  subscribeToFavourites,
  addFavourite,
  removeFavourite,
} from "../services/favourites.js";

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useLocalStorage("campuseats-cart", []);
  const [favState, setFavState] = useState({
    uid: null,
    items: [],
    pending: false,
  });
  const [pendingFavIds, setPendingFavIds] = useState([]);

  // Digit 3: Live favourites synchronization with Cloud Firestore (including offline metadata)
  useEffect(() => {
    if (!user) return;
    const unsubscribe = subscribeToFavourites(
      user.uid,
      (itemIds, pending) => {
        setFavState({ uid: user.uid, items: itemIds, pending });
        if (!pending) {
          setPendingFavIds([]);
        }
      },
      (err) => console.error("Error loading favourites from Firestore:", err),
    );
    return unsubscribe;
  }, [user]);

  const favourites = useMemo(
    () => (user && favState.uid === user.uid ? favState.items : []),
    [user, favState],
  );

  const favouritesPending = Boolean(
    user && favState.uid === user.uid && favState.pending,
  );

  // useCallback: the SAME function every render, so memo(MenuItemCard) can skip work.
  const addToCart = useCallback(
    (item) => {
      setCart((prev) => {
        const existing = prev.find((line) => line.item.id === item.id);
        if (existing) {
          return prev.map((line) =>
            line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line,
          );
        }
        return [...prev, { item, qty: 1 }];
      });
    },
    [setCart],
  );

  const changeQty = useCallback(
    (itemId, delta) => {
      setCart((prev) =>
        prev
          .map((line) =>
            line.item.id === itemId ? { ...line, qty: line.qty + delta } : line,
          )
          .filter((line) => line.qty > 0),
      );
    },
    [setCart],
  );

  const removeFromCart = useCallback(
    (itemId) => {
      setCart((prev) => prev.filter((line) => line.item.id !== itemId));
    },
    [setCart],
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, [setCart]);

  // Do not block on await so offline favourites update the local cache immediately.
  const toggleFavourite = useCallback(
    (itemId) => {
      if (!user) return;
      setPendingFavIds((prev) =>
        prev.includes(itemId) ? prev : [...prev, itemId],
      );
      const write = favourites.includes(itemId)
        ? removeFavourite(user.uid, itemId)
        : addFavourite(user.uid, itemId);
      write.catch((err) => console.error("Error updating favourite:", err));
    },
    [user, favourites],
  );

  // useMemo: a new value object only when the cart or favourites change.
  const value = useMemo(() => {
    const count = cart.reduce((sum, line) => sum + line.qty, 0);
    const total = cart.reduce(
      (sum, line) => sum + line.item.price * line.qty,
      0,
    );
    return {
      cart,
      count,
      total,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      favourites,
      favouritesPending,
      pendingFavIds,
      toggleFavourite,
    };
  }, [
    cart,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    favourites,
    favouritesPending,
    pendingFavIds,
    toggleFavourite,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export default CartProvider;
