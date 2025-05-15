import { LoadingOutlined } from "@ant-design/icons";
import { Typography } from "antd";
import { type ReactNode } from "react";
import { formatBytes } from "~/utils/formatBytes";

const { Text } = Typography;

interface ImageSizeProps {
  imageBlob: Blob | undefined;
  isError: boolean;
  isLoading: boolean;
}

export const ImageSize = ({
  imageBlob,
  isError,
  isLoading,
}: ImageSizeProps) => {
  let content: ReactNode;

  if (isLoading) {
    content = <LoadingOutlined />;
  } else if (isError || !imageBlob) {
    content = <Text type="danger">Error</Text>;
  } else {
    content = <Text type="secondary">{formatBytes(imageBlob.size)}</Text>;
  }

  return <Text>Image Size: {content}</Text>;
};
