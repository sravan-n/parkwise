import { Outlet, Route, Routes } from "react-router-dom";

import { Spinner } from "@/components/ui/spinner";

import { useStateContext } from "@/context/StateAndParksContext";
import { PARK_ROUTES } from "./park-routes";

export default function ParkLayout() {
  const { parkStatus: status, park } = useStateContext();

  if (status === "loading") {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner className="size-8 text-muted-foreground" />
      </div>
    );
  }

  if (status === "error") {
    return <p className="text-muted-foreground">Couldn't load park.</p>;
  }

  if (!park) {
    return <p className="text-muted-foreground">Park not found.</p>;
  }

  return (
    <Routes>
      <Route element={<Outlet context={park} />}>
        {PARK_ROUTES.map((route) =>
          route.path ? (
            <Route key={route.path} path={route.path} element={route.element} />
          ) : (
            <Route key="index" index element={route.element} />
          ),
        )}
      </Route>
    </Routes>
  );
}
