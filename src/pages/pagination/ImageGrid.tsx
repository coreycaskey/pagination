import { type PropsWithChildren } from "react";

/*
  Statically sized image grid
*/

export const ImageGrid = ({ children }: PropsWithChildren) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "240px 240px 240px",
      gridTemplateRows: "240px 240px 240px",
      gap: "10px 10px",
    }}
  >
    {children}
  </div>
);
