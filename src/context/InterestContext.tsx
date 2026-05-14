import React, { createContext, useContext, useState, ReactNode } from "react";

type InterestContextType = {
  interests: string[];
  setInterests: (items: string[]) => void;
  toggleInterest: (item: string) => void;
  clearInterests: () => void;
};

const InterestContext = createContext<InterestContextType | undefined>(undefined);

export const InterestProvider = ({ children }: { children: ReactNode }) => {
  const [interests, setInterestsState] = useState<string[]>([]);

  // Replace entire list
  const setInterests = (items: string[]) => {
    setInterestsState(items);
  };

  // Add / Remove single item
  const toggleInterest = (item: string) => {
    setInterestsState((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  // Clear all
  const clearInterests = () => {
    setInterestsState([]);
  };

  return (
    <InterestContext.Provider
      value={{
        interests,
        setInterests,
        toggleInterest,
        clearInterests,
      }}
    >
      {children}
    </InterestContext.Provider>
  );
};

export const useInterests = () => {
  const context = useContext(InterestContext);

  if (!context) {
    throw new Error("useInterests must be used within InterestProvider");
  }

  return context;
};