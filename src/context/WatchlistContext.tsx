import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const WatchlistContext = createContext<any>(null);

export const WatchlistProvider = ({ children }: any) => {
  const [watchlist, setWatchlist] = useState<any[]>([]);

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = async () => {
    const data = await AsyncStorage.getItem("watchlist");
    if (data) {
      setWatchlist(JSON.parse(data));
    }
  };

  const addToWatchlist = async (movie: any) => {

    const exists = watchlist.some((m) => m.id === movie.id);
    if (exists) return;

    const updated = [...watchlist, movie];

    setWatchlist(updated);
    await AsyncStorage.setItem("watchlist", JSON.stringify(updated));
  };

  const removeFromWatchlist = async (movie: any) => {

    const updated = watchlist.filter((m) => m.id !== movie.id);

    setWatchlist(updated);
    await AsyncStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist }}
    >
      {children}
    </WatchlistContext.Provider>
  );
};