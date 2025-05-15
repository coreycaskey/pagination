import { type RouteObject, createBrowserRouter } from "react-router";
import {
  Home,
  PaginationPage,
  LoadMorePage,
  InfiniteScrollPage,
} from "~/pages";
import { APP_ROUTES, type AppRoutes } from "~/routing/routes";
import { PageNotFound } from "~/pages/PageNotFound";

type AppRouteObject = RouteObject & { path: AppRoutes };

const ROUTE_OBJECTS: AppRouteObject[] = [
  {
    path: APP_ROUTES.HOME_PATH,
    element: <Home />,
  },
  {
    path: APP_ROUTES.PAGINATION_PATH,
    element: <PaginationPage />,
  },
  {
    path: APP_ROUTES.LOAD_MORE_PATH,
    element: <LoadMorePage />,
  },
  {
    path: APP_ROUTES.INFINITE_SCROLL_PATH,
    element: <InfiniteScrollPage />,
  },
  {
    path: "*",
    element: <PageNotFound />,
  },
];

export const BROWSER_ROUTER = createBrowserRouter(ROUTE_OBJECTS);
