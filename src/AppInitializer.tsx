import { useEffect, useState, type ReactNode } from "react";
import { useMatch } from "react-router-dom";
import { InitializerService } from "@/services/InitializerService";
import { StateAndParksContext, type LoadStatus } from "@/context/StateAndParksContext";
import type { Park } from "@/services/models/park";

/** What was loaded for a code (state code or park code), or that loading failed. */
interface LoadResult<T> {
  code: string;
  data?: T;
  failed?: boolean;
  loading?: boolean;
}

/**
 * Loads what the current route needs and provides it to the app:
 * Explore gets the parks for the user's state, a park page gets its park.
 */
export default function AppInitializer({ children }: { children: ReactNode }) {
  const parkCode = useMatch("/parks/:parkCode/*")?.params.parkCode ?? "";
  const [locationResolved, setLocationResolved] = useState(false);
  const [stateCode, setStateCode] = useState("");
  const [parksByState, setParksByState] = useState<LoadResult<Park[]>>();
  const [park, setPark] = useState<LoadResult<Park>>();

  // Ask for location first, so Explore loads only the user's state.
  useEffect(() => {
    InitializerService.resolveStateCode().then((code) => {
      setStateCode(code);
      setLocationResolved(true);
    });
  }, []);

  // Explore: load the state's parks once location is known. Skipped on park pages.
  useEffect(() => {
    if (parkCode || !locationResolved) return;
    let cancelled = false;
    setParksByState({ code: stateCode, loading: true });
    InitializerService.loadParksByState(stateCode).then(
      (parks) => !cancelled && setParksByState({ code: stateCode, data: parks }),
      () => !cancelled && setParksByState({ code: stateCode, failed: true }),
    );
    return () => {
      cancelled = true;
    };
  }, [parkCode, locationResolved, stateCode]);

  // Park page: load the park by its parkCode. No state call is needed.
  useEffect(() => {
    if (!parkCode) return;
    let cancelled = false;
    InitializerService.loadPark(parkCode).then(
      (loadedPark) => !cancelled && setPark({ code: parkCode, data: loadedPark }),
      () => !cancelled && setPark({ code: parkCode, failed: true }),
    );
    return () => {
      cancelled = true;
    };
  }, [parkCode]);

  let parksStatus: LoadStatus = "loading";
  if (parksByState?.code === stateCode) {
    if (parksByState.failed) parksStatus = "error";
    else if (!parksByState.loading) parksStatus = "ready";
  }

  let parkStatus: LoadStatus = "loading";
  if (park?.code === parkCode) {
    if (park.failed) parkStatus = "error";
    else if (park.data) parkStatus = "ready";
    else parkStatus = "not-found";
  }

  return (
    <StateAndParksContext.Provider
      value={{
        stateCode,
        setStateCode,
        parks: parksByState?.data ?? [],
        parksStatus,
        park: parkStatus === "ready" ? park?.data : undefined,
        parkStatus,
      }}
    >
      {children}
    </StateAndParksContext.Provider>
  );
}