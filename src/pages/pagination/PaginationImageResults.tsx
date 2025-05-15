import { Fragment, type ReactNode, useEffect, useState } from "react";
import { ShimmerSkeleton } from "~/components/ShimmerSkeleton";
import { type ResultsComponentProps } from "~/components/types";
import { Pagination } from "antd";
import { PAGINATION_LIMIT } from "~/api/constants";
import { useSimpleQueryApproach } from "~/pages/hooks/useSimpleQueryApproach";
import { SkeletonCard } from "~/components/SkeletonCard";
import caveman from "~/assets/error.gif";
import { ImageGrid } from "./ImageGrid";
import { Image } from "../../components/Image";

interface PaginationImageResultsProps extends ResultsComponentProps {}

/**
 * useInfiniteQuery could also be used here if we don't want to maintain the page cursor
 * ourselves and/or the next cursor is provided as part of the API response. This would
 * also save the total results that exists on each page response
 *
 *
 * @param param0
 *
 * @returns
 */
export const PaginationImageResults = ({
  queryInput,
}: PaginationImageResultsProps) => {
  const {
    imageResults,
    error,
    isColdLoading,
    pageNum,
    setPageNum,
    totalResults,
  } = useSimpleQueryApproach(queryInput);

  const hasError = !!error;
  const hasNoResults = !imageResults || !imageResults.results.length;

  let content: ReactNode;

  if (isColdLoading) {
    content = (
      <ImageGrid>
        {new Array(9).fill(true).map((_, i) => (
          // eslint-disable-next-line react/no-array-index-key
          <SkeletonCard key={i} />
        ))}
      </ImageGrid>
    );
  } else if (hasError) {
    // TODO:
    content = <img src={caveman} alt="caveman" />;
  } else if (hasNoResults) {
    // TODO:
    content = <p>No results found</p>;
  } else {
    content = (
      <ImageGrid>
        {imageResults.results.map(
          ({ urls, imageId, altText, likes, defaultWidth, defaultHeight }) => {
            return (
              <Fragment key={imageId}>
                <Image
                  urls={urls}
                  altText={altText}
                  likes={likes}
                  defaultWidth={defaultWidth}
                  defaultHeight={defaultHeight}
                />
              </Fragment>
            );
          },
        )}
      </ImageGrid>
    );
  }

  // TODO: how does pagination look when errored? just zeroes?

  return (
    <>
      {content}

      {/* TODO: show this even when loading or error */}
      <Pagination
        current={pageNum}
        pageSize={PAGINATION_LIMIT}
        total={totalResults}
        onChange={(page, pageSize) => setPageNum(page)}
        showSizeChanger={false}
        showQuickJumper
        showTotal={(total, range) =>
          `${range[0]}-${range[1]} of ${total} items`
        }
        disabled={hasError || hasNoResults}
      />
    </>
  );
};
