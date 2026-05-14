import React, { createContext, useState } from "react";

type ProfileContextType = {
  profileImage: any;
  setProfileImage: (img: any) => void;
};

export const ProfileContext = createContext<ProfileContextType>({
  profileImage: null,
  setProfileImage: () => {},
});

export const ProfileProvider = ({ children }: any) => {
  const [profileImage, setProfileImage] = useState(null);

  return (
    <ProfileContext.Provider value={{ profileImage, setProfileImage }}>
      {children}
    </ProfileContext.Provider>
  );
};