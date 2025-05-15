export const getImageDimensions = (
  imageUrl: string,
  baseWidth: number,
  baseHeight: number,
) => {
  const sizeRatio = baseWidth / baseHeight;

  let width = baseWidth;
  let height = baseHeight;

  // the `w` query param is only applied to non-regular image urls
  const queryParamWidth = Number(new URLSearchParams(imageUrl).get("w"));

  if (queryParamWidth) {
    width = queryParamWidth;
    height = queryParamWidth / sizeRatio;
  }

  return { width: Math.round(width), height: Math.round(height) };
};
