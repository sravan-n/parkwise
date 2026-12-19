import { createContext, useContext } from "react";
import type { Park } from "@/services/models/park";

export type LoadStatus = "loading" | "ready" | "not-found" | "error";

export interface StateContextValue {
  stateCode: string;
  setStateCode: (stateCode: string) => void;
  /** Explore parks for stateCode */
  parks: Park[];
  parksStatus: LoadStatus;
  /** The park for the current /parks/:parkCode route */
  park?: Park;
  parkStatus: LoadStatus;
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