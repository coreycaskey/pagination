import { type InternalImageSizes } from "~/api/types/internal-types";

export const IMAGE_SIZE_RADIO_OPTIONS: {
  label: InternalImageSizes;
  value: InternalImageSizes;
}[] = [
  { label: "thumbnail", value: "thumbnail" },
  { label: "small", value: "small" },
  { label: "medium", value: "medium" },
  { label: "large", value: "large" },
];
