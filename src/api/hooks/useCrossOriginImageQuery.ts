import { useQuery } from "@tanstack/react-query";
import { type InternalImageResponse } from "../types/internal-types";
import { fetchImageCrossOrigin } from "../utils/services";

interface CrossOriginImageQueryProps {
  uri: string;
}

/**
 * Fetches the blob data from a cross-origin image uri.
 *
 * @param uri - the image uri to fetch from
 *
 * @returns UseQueryResult<InternalImageResponse>: https://tanstack.com/query/latest/docs/framework/react/reference/useQuery
 */
export const useCrossOriginImageQuery = ({ uri }: CrossOriginImageQueryProps) =>
  useQuery<InternalImageResponse>({
    queryKey: ["download", uri],
    queryFn: () => fetchImageCrossOrigin(uri),
  });
