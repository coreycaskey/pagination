export const APP_ROUTES = {
  HOME_PATH: "/",
  PAGINATION_PATH: "/pagination",
  LOAD_MORE_PATH: "/load-more",
  INFINITE_SCROLL_PATH: "/infinite-scroll",
  FALLBACK: "*",
} as const;

export type AppRoutes = (typeof APP_ROUTES)[keyof typeof APP_ROUTES];
