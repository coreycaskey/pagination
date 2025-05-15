import { BASE_QUERY, PAGINATION_LIMIT } from "../constants";
import { type ExternalQueryResponse } from "../types/exernal-types";
import { type InternalImageResponse } from "../types/internal-types";
import { mapImageResultsQueryResponse } from "./mappers";

export const fetchImageResults = async (
  queryInput: string,
  pageNum: number,
  pageLimit = PAGINATION_LIMIT,
) => {
  const response = await fetch(
    `${BASE_QUERY}&query=${queryInput}&page=${pageNum}&per_page=${pageLimit}`,
  );

  const data: ExternalQueryResponse = await response.json();

  // // TODO: remove
  // throw new Error('something');

  return mapImageResultsQueryResponse(data);
};

export const fetchImageCrossOrigin = async (
  uri: string,
): Promise<InternalImageResponse> => {
  const image = await fetch(uri, { mode: "cors" });
  const imageBlob = await image.blob();
  const localizedImageUrl = URL.createObjectURL(imageBlob);

  return { imageBlob, localizedImageUrl };
};
