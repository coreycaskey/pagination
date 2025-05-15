import { Flex, Image, Input, Modal, Radio, Typography } from "antd";
import { type Dispatch, type SetStateAction, useState } from "react";
import {
  type InternalImageSizes,
  type InternalImageUrls,
} from "~/api/types/internal-types";
import { useCrossOriginImageQuery } from "~/api/hooks/useCrossOriginImageQuery";
import { IMAGE_FALLBACK } from "~/assets/imageFallback";
import { downloadSameOrigin } from "~/utils/download";
import { IMAGE_SIZE_RADIO_OPTIONS } from "./constants";
import { ImageDimensions } from "./ImageDimensions";
import { ImageSize } from "./ImageSize";

const { Text } = Typography;

interface DownloadModalProps {
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  urls: InternalImageUrls;
  defaultWidth: number;
  defaultHeight: number;
}

export const DownloadModal = ({
  isModalOpen,
  setIsModalOpen,
  urls,
  defaultWidth,
  defaultHeight,
}: DownloadModalProps) => {
  const [imageSize, setImageSize] = useState<InternalImageSizes>("thumbnail");
  const [fileName, setFileName] = useState<string>("");

  const {
    data: imageResponse,
    isError,
    isLoading,
  } = useCrossOriginImageQuery({ uri: urls[imageSize] });

  return (
    <Modal
      title="Download Asset"
      centered
      open={isModalOpen}
      onOk={() => {
        if (imageResponse) {
          downloadSameOrigin(imageResponse.localizedImageUrl, fileName);
        }

        setIsModalOpen(false);
      }}
      onCancel={() => setIsModalOpen(false)}
      okButtonProps={{
        disabled: isLoading || isError || !imageResponse || !fileName,
      }}
      width="fit-content"
    >
      <Flex
        justify="center"
        gap="large"
        style={{ paddingTop: "20px", paddingBottom: "20px" }}
      >
        <Flex vertical gap="middle">
          <Flex vertical justify="flex-start" gap="small">
            <Text>Select a file size:</Text>
            <Radio.Group
              optionType="button"
              options={IMAGE_SIZE_RADIO_OPTIONS}
              value={imageSize}
              onChange={(e) => setImageSize(e.target.value)}
            />
          </Flex>

          <ImageDimensions
            imageUrl={urls[imageSize]}
            defaultWidth={defaultWidth}
            defaultHeight={defaultHeight}
          />

          <ImageSize
            imageBlob={imageResponse?.imageBlob}
            isError={isError}
            isLoading={isLoading}
          />

          <Flex align="center" gap="small">
            <Text style={{ minWidth: "fit-content" }}>File Name:</Text>
            <Input
              value={fileName}
              onChange={(e) => setFileName(e.target.value)}
              placeholder="sample.png"
            />
          </Flex>
        </Flex>

        <Flex vertical justify="flex-start" gap="small">
          <Text>Image Preview</Text>

          <Image
            src={urls.thumbnail}
            fallback={IMAGE_FALLBACK}
            preview={false}
            height={240}
            width={240}
            style={{
              objectFit: "contain",
              backgroundColor: "lightgray",
              borderRadius: "12px",
            }}
          />
        </Flex>
      </Flex>
    </Modal>
  );
};
