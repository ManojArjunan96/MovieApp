import React from "react";
import { InterestProvider, WatchlistProvider, FavoritesProvider } from "@/context";
import { ProfileProvider } from "./ProfileContext";

const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    
    <InterestProvider>
      <WatchlistProvider>
        <FavoritesProvider>
          <ProfileProvider> 
          {children}
          </ProfileProvider>
        </FavoritesProvider>
      </WatchlistProvider>
    </InterestProvider>
    
  );
};

export default AppProviders;