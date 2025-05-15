import { QueryClientProvider } from "@tanstack/react-query";
import { ErrorBoundary } from "react-error-boundary";
import { RouterProvider } from "react-router";
import { QUERY_CLIENT } from "./api/queryClient";
import { ErrorFallback } from "./components/ErrorFallback";
import { BROWSER_ROUTER } from "./routing/router";

// TODO: error boundary for 404, and other errors

export const App = () => {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <QueryClientProvider client={QUERY_CLIENT}>
        <RouterProvider router={BROWSER_ROUTER} />
      </QueryClientProvider>
    </ErrorBoundary>
  );
};
