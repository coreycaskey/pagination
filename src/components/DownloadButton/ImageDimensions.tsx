import { Typography } from "antd";
import { getImageDimensions } from "./helpers/getImageDimensions";

const { Text } = Typography;

interface ImageDimensionsProps {
  imageUrl: string;
  defaultWidth: number;
  defaultHeight: number;
}

export const ImageDimensions = ({
  imageUrl,
  defaultWidth,
  defaultHeight,
}: ImageDimensionsProps) => {
  const { width, height } = getImageDimensions(
    imageUrl,
    defaultWidth,
    defaultHeight,
  );

  return (
    <Text>
      Image Dimensions:{" "}
      <Text type="secondary">
        {width} x {height}
      </Text>
    </Text>
  );
};
