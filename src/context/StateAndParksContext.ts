import { createContext, useContext } from "react";
import type { Park } from "@/services/models/park";

export interface StateContextValue {
  stateCode: string;
  setStateCode: (stateCode: string) => void;
  parks: Park[];
  setParks: (parks: Park[]) => void;
}

export const StateAndParksContext = createContext<StateContextValue | undefined>(
  undefined,
);

export function useStateContext(): StateContextValue {
  const context = useContext(StateAndParksContext);

  if (!context) {
    throw new Error("useStateContext must be used within StateAndParksContext.Provider");
  }

  return context;
}
