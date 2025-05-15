import { type CSSProperties } from "react";
import "./skeleton.css";

// TODO: take in specific animation key

type AnimationType = "shimmer" | "breathing";

interface ShimmerSkeletonProps {
  className?: AnimationType;
  height: number | string;
  width: number | string;
  style?: CSSProperties;
}

export const ShimmerSkeleton = ({
  className = "shimmer",
  height,
  width,
  style,
}: ShimmerSkeletonProps) => (
  <div className={className} style={{ height, width, ...style }} />
);
