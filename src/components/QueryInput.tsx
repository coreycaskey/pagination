import { Layout, Typography } from "antd";
import { useState, type ReactElement } from "react";
// TODO
// eslint-disable-next-line import/named
import { useDebounce } from "@uidotdev/usehooks";
import { type ResultsComponentProps } from "./types";

const { Content } = Layout;
const { Text } = Typography;

interface QueryInputProps {
  resultsComponent: (props: ResultsComponentProps) => ReactElement;
}

export const QueryInput = ({
  resultsComponent: ResultsComponent,
}: QueryInputProps) => {
  // TODO: reset to empty string
  const [queryInput, setQueryInput] = useState("cat");

  const debouncedQueryInput = useDebounce(queryInput, 500);

  return (
    <>
      {/* TODO: make this a section as well ? */}
      <div
        style={{
          background: "lightgray",
          position: "sticky",
          display: "flex",
          gap: "4px",
        }}
      >
        <Text style={{ color: "white" }}>
          Enter a term to search for related images:
        </Text>
        <input
          value={queryInput}
          onChange={(e) => setQueryInput(e.target.value)}
        />
      </div>

      {/* TODO: is this the correct semantic html ? */}
      <section style={{ height: "calc(100vh - 64px)" }}>
        {!!debouncedQueryInput && (
          <ResultsComponent queryInput={debouncedQueryInput} />
        )}
      </section>
    </>
  );
};
