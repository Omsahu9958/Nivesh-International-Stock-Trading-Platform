// context/GeneralContext.js
// Dashboard-only UI state: which stock the "Buy/Sell" modal is open for.
// Mirrors the original clone's GeneralContext but supports both buy and sell.

import React, { createContext, useContext, useState } from "react";
import BuyActionWindow from "../components/dashboard/BuyActionWindow";

const GeneralContext = createContext({
  openOrderWindow: (_symbol, _mode) => {},
  closeOrderWindow: () => {},
});

export const GeneralContextProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [symbol, setSymbol] = useState("");
  const [orderMode, setOrderMode] = useState("BUY");

  const openOrderWindow = (stockSymbol, mode = "BUY") => {
    setSymbol(stockSymbol);
    setOrderMode(mode);
    setIsOpen(true);
  };

  const closeOrderWindow = () => {
    setIsOpen(false);
    setSymbol("");
  };

  return (
    <GeneralContext.Provider value={{ openOrderWindow, closeOrderWindow }}>
      {children}
      {isOpen && (
        <BuyActionWindow symbol={symbol} orderMode={orderMode} onClose={closeOrderWindow} />
      )}
    </GeneralContext.Provider>
  );
};

export const useGeneralContext = () => useContext(GeneralContext);
export default GeneralContext;
