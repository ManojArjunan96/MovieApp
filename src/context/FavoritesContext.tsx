import React, { createContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const FavoritesContext = createContext<any>(null);

export const FavoritesProvider = ({ children }: any) => {
  const [favorites, setFavorites] = useState<any[]>([]);

  // Load favorites when app starts
  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const saved = await AsyncStorage.getItem("favorites");
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (e) {
      console.log("Error loading favorites", e);
    }
  };

  const saveFavorites = async (data: any[]) => {
    try {
      await AsyncStorage.setItem("favorites", JSON.stringify(data));
    } catch (e) {
      console.log("Error saving favorites", e);
    }
  };

  const addToFavorites = (movie: any) => {
    setFavorites(prev => {
      if (prev.some(m => m.id === movie.id)) return prev;

      const updated = [...prev, movie];
      saveFavorites(updated);
      return updated;
    });
  };

  const removeFromFavorites = (movie: any) => {
    setFavorites(prev => {
      const updated = prev.filter(m => m.id !== movie.id);
      saveFavorites(updated);
      return updated;
    });
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addToFavorites, removeFromFavorites }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};