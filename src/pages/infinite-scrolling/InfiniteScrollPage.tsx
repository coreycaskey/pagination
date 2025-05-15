import { QueryInput } from "~/components/QueryInput";
import { Page } from "~/pages/Page";
import { InfiniteScrollImageResults } from "./InfiniteScrollImageResults";

export const InfiniteScrollPage = () => {
  return (
    <Page>
      <QueryInput resultsComponent={InfiniteScrollImageResults} />
    </Page>
  );
};
