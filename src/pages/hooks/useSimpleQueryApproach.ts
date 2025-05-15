import { useEffect, useState } from "react";
import { PAGINATION_LIMIT } from "~/api/constants";
import { useImageGalleryQuery } from "~/api/hooks/useImageGalleryQuery";

/**
 * This is an abstracted hook use basic useQuery for paginated results.
 * This is a simpler approach from the hook perspective because it's not
 * the infinite version, but it means current page, total results, all results,
 * etc. need to be stored explicitly rather than by react query
 *
 */

export const useSimpleQueryApproach = (queryInput: string) => {
  const [pageNum, setPageNum] = useState(1);
  const [cachedTotalResults, setCachedTotalResults] = useState(0);
  // const [allResults, setAllResults] = useState<InternalImageResult[]>([]); // TODO:

  const {
    data: imageResults,
    error,
    isLoading: isColdLoading,
  } = useImageGalleryQuery({
    queryInput,
    pageNum,
    pageLimit: PAGINATION_LIMIT,
  });

  // handles edge case where 0 results come back, fall back to previous value
  const totalResults = imageResults?.totalResults || cachedTotalResults;

  useEffect(() => {
    setCachedTotalResults(totalResults);
  }, [totalResults]);

  return {
    imageResults,
    error,
    isColdLoading,
    pageNum,
    setPageNum,
    totalResults,
  };
};
