import { Route, Routes } from "react-router-dom";
import { Spinner } from "@/components/ui/spinner";
import { useStateContext } from "@/context/StateAndParksContext";
import { EXPLORE_ROUTES } from "./explore-routes";

export default function ExploreLayout() {
  const { parksStatus } = useStateContext();

  if (parksStatus === "loading") {
    return (
      <div className="flex h-full items-center justify-center">
        <Spinner className="size-8 text-muted-foreground" />
      </div>
    );
  }
  if (parksStatus === "error") {
    return <p className="text-muted-foreground">Couldn't load parks.</p>;
  }

  return (
    <Routes>
      {EXPLORE_ROUTES.map((route) =>
        route.path ? (
          <Route key={route.path} path={route.path} element={route.element} />
        ) : (
          <Route key="index" index element={route.element} />
        ),
      )}
    </Routes>
  );
}