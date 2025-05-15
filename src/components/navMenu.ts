import type { MenuProps } from "antd";
import { APP_ROUTES, type AppRoutes } from "~/routing/routes";

type MenuItem = Required<MenuProps>["items"][number] & { key?: AppRoutes };

export const NAV_MENU: MenuItem[] = [
  {
    label: "Home",
    key: APP_ROUTES.HOME_PATH,
  },
  {
    label: "Pagination Example",
    key: APP_ROUTES.PAGINATION_PATH,
  },
  {
    label: "Load More Example",
    key: APP_ROUTES.LOAD_MORE_PATH,
  },
  {
    label: "Infinite Scroll Example",
    key: APP_ROUTES.INFINITE_SCROLL_PATH,
  },
];
