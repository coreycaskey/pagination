import { ShimmerSkeleton } from "./ShimmerSkeleton";
import { IMAGE_DIMENSION } from "./constants";

// TODO: ensure resizability

export const SkeletonCard = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <ShimmerSkeleton
        className="shimmer"
        height={IMAGE_DIMENSION}
        width={IMAGE_DIMENSION}
        style={{
          borderRadius: "12px",
        }}
      />

      <ShimmerSkeleton
        className="shimmer"
        height={32}
        width={IMAGE_DIMENSION}
        style={{ borderRadius: "12px" }}
      />
    </div>
  );
};
