import { QueryInput } from "~/components/QueryInput";
import { Page } from "~/pages/Page";
import { PaginationImageResults } from "./PaginationImageResults";

export const PaginationPage = () => {
  return (
    <Page>
      <QueryInput resultsComponent={PaginationImageResults} />
    </Page>
  );
};
