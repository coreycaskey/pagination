import {
  type ExternalImageResult,
  type ExternalImageUrls,
  type ExternalQueryResponse,
} from "../types/exernal-types";
import {
  type InternalImageResult,
  type InternalImageUrls,
  type InternalQueryResponse,
} from "../types/internal-types";

const mapImageUrls = (imageUrls: ExternalImageUrls): InternalImageUrls => {
  const { thumb, regular, full } = imageUrls;

  return {
    ...imageUrls,
    thumbnail: thumb,
    medium: regular,
    large: full,
  };
};

const mapImageResult = (
  imageResult: ExternalImageResult,
): InternalImageResult => {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  const { id, alt_description, urls, width, height } = imageResult;

  return {
    ...imageResult,
    imageId: id,
    altText: alt_description,
    urls: mapImageUrls(urls),
    defaultWidth: width,
    defaultHeight: height,
  };
};

export const mapImageResultsQueryResponse = (
  queryResponse: ExternalQueryResponse,
): InternalQueryResponse => {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  const { total, total_pages, results } = queryResponse;

  return {
    totalResults: total,
    totalPages: total_pages,
    results: results.map(mapImageResult),
  };
};
