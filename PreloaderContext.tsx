"use client";

import React, { createContext, useContext, useState } from "react";

const PreloaderContext = createContext({
  isReady: false,
  setReady: (val: boolean) => {}
});

export const PreloaderProvider = ({ children }: { children: React.ReactNode }) => {
  const [isReady, setReady] = useState(false);
  
  return (
    <PreloaderContext.Provider value={{ isReady, setReady }}>
      {children}
    </PreloaderContext.Provider>
  );
};

export const usePreloader = () => useContext(PreloaderContext);
