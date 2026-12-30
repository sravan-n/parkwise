import { Outlet, Route, Routes, useLocation } from "react-router-dom";

import { Spinner } from "@/components/ui/spinner";

import Seo from "@/components/common/Seo";
import { useStateContext } from "@/context/StateAndParksContext";
import { PARK_ROUTES } from "./park-routes";

export default function ParkLayout() {
  const { parkStatus: status, park } = useStateContext();
  const { pathname } = useLocation();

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

  const isAlertsPage = pathname.endsWith("/alerts");
  const title = isAlertsPage
    ? `${park.fullName} Alerts | Parkwise`
    : `${park.fullName} | Parkwise`;
  const description =
    park.description ||
    `Explore ${park.fullName}, including park details and visitor information.`;
  const image = park.images.find((item) => item.url)?.url;

  return (
    <>
      <Seo
        title={title}
        description={description.slice(0, 160)}
        canonicalPath={pathname}
        image={image}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "TouristAttraction",
          name: park.fullName,
          description: description,
          url: `https://parkwiseus.com${pathname}`,
          image: image ? [image] : undefined,
          touristType: "National Park Visitor",
        }}
      />
      <Routes>
        <Route element={<Outlet context={park} />}>
          {PARK_ROUTES.map((route) =>
            route.path ? (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ) : (
              <Route key="index" index element={route.element} />
            ),
          )}
        </Route>
      </Routes>
    </>
  );
}
