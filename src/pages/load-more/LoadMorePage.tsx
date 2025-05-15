import { QueryInput } from "~/components/QueryInput";
import { Page } from "~/pages/Page";
import { LoadMoreImageResults } from "./LoadMoreImageResults";

export const LoadMorePage = () => {
  return (
    <Page>
      <QueryInput resultsComponent={LoadMoreImageResults} />
    </Page>
  );
};
