import { useInfiniteQuery } from "@tanstack/react-query";
import { type InternalQueryResponse } from "../types/internal-types";
import { fetchImageResults } from "../utils/services";

interface ImageGalleryInfiniteQueryProps {
  queryInput: string;
  pageLimit: number;
}

/**
 * Fetches fresh data from endpoint based on `queryInput` param, and provides
 * a callback to pull next page of data based on `getNextPageParam` value. The
 * current page number is handled internally as long as an initial page number
 * is provided.
 *
 * @param queryInput - text that user wants to query by
 * @param pageLimit - number of results to return from each page request
 *
 * @returns UseQueryResult: https://tanstack.com/query/latest/docs/framework/react/guides/infinite-queries
 */
export const useImageGalleryInfiniteQuery = ({
  queryInput,
  pageLimit,
}: ImageGalleryInfiniteQueryProps) =>
  useInfiniteQuery<InternalQueryResponse>({
    queryKey: ["query", queryInput],
    queryFn: ({ pageParam }) =>
      fetchImageResults(queryInput, Number(pageParam), pageLimit),
    initialPageParam: 1,
    getNextPageParam: (lastPage, pages) => {
      if (pages.length < lastPage.totalPages) {
        return pages.length + 1;
      }

      return undefined;
    },
  });
