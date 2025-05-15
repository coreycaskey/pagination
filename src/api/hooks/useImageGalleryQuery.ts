import { useQuery } from "@tanstack/react-query";
import { type InternalQueryResponse } from "../types/internal-types";
import { fetchImageResults } from "../utils/services";

interface ImageGalleryQueryProps {
  queryInput: string;
  pageNum: number;
  pageLimit: number;
}

/**
 * Fetches fresh data from endpoint based on `queryInput`, `pageNum`, and `pageLimit` params.
 * Repeated params will pull from cache.
 *
 * @param queryInput - text user wants to query by
 * @param pageNum - current page of fetched results
 * @param pageLimit - max results per page
 *
 * @returns UseQueryResult<InternalQueryResponse>: https://tanstack.com/query/latest/docs/framework/react/reference/useQuery
 */
export const useImageGalleryQuery = ({
  queryInput,
  pageNum,
  pageLimit,
}: ImageGalleryQueryProps) =>
  useQuery<InternalQueryResponse>({
    queryKey: ["query", queryInput, pageNum, pageLimit],
    queryFn: () => fetchImageResults(queryInput, pageNum, pageLimit),
  });
