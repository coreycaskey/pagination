import { HeartTwoTone } from "@ant-design/icons";
import { Flex, Image as AntImage, Typography } from "antd";
import { type InternalImageUrls } from "~/api/types/internal-types";
import { IMAGE_FALLBACK } from "~/assets/imageFallback";
import { DownloadButton } from "./DownloadButton/DownloadButton";
import { IMAGE_DIMENSION } from "./constants";

const { Text } = Typography;

interface ImageProps {
  urls: InternalImageUrls;
  altText: string;
  likes: number;
  defaultWidth: number;
  defaultHeight: number;
}

export const Image = ({
  urls,
  altText,
  likes,
  defaultWidth,
  defaultHeight,
}: ImageProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <AntImage
        src={urls.thumbnail}
        alt={altText}
        fallback={IMAGE_FALLBACK}
        preview={false}
        height={IMAGE_DIMENSION}
        width={IMAGE_DIMENSION}
        style={{
          objectFit: "scale-down",
          backgroundColor: "lightgray",
          borderRadius: "12px",
        }}
      />

      <Flex gap="large">
        <DownloadButton
          urls={urls}
          defaultWidth={defaultWidth}
          defaultHeight={defaultHeight}
        />

        <Flex align="center" gap="small">
          <HeartTwoTone /> <Text>{likes}</Text>
        </Flex>
      </Flex>
    </div>
  );
};
