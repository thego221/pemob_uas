import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WISHLIST_KEY = '@kampusmarket/wishlist';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  // Muat wishlist tersimpan saat pertama kali.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(WISHLIST_KEY);
        if (raw) setItems(JSON.parse(raw));
      } catch (e) {
        // abaikan
      } finally {
        setReady(true);
      }
    })();
  }, []);

  // Simpan setiap kali wishlist berubah (setelah data siap).
  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(WISHLIST_KEY, JSON.stringify(items)).catch(() => {});
  }, [items, ready]);

  function isInWishlist(id) {
    return items.some((it) => it.id === id);
  }

  function toggleWishlist(product) {
    setItems((prev) => {
      if (prev.some((it) => it.id === product.id)) {
        return prev.filter((it) => it.id !== product.id);
      }
      // Simpan hanya field penting agar ringan.
      const compact = {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
        category: product.category,
        rating: product.rating,
        discountPercentage: product.discountPercentage,
      };
      return [compact, ...prev];
    });
  }

  function removeFromWishlist(id) {
    setItems((prev) => prev.filter((it) => it.id !== id));
  }

  function clearWishlist() {
    setItems([]);
  }

  const value = {
    items,
    count: items.length,
    isInWishlist,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist harus dipakai di dalam <WishlistProvider>');
  return ctx;
}

export default WishlistContext;
