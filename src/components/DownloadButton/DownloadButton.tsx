import { CloudDownloadOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import { type InternalImageUrls } from "~/api/types/internal-types";
import { DownloadModal } from "./DownloadModal";

interface DownloadButtonProps {
  urls: InternalImageUrls;
  defaultWidth: number;
  defaultHeight: number;
}

export const DownloadButton = ({
  urls,
  defaultWidth,
  defaultHeight,
}: DownloadButtonProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsModalOpen(true)}
        icon={<CloudDownloadOutlined />}
      />

      {isModalOpen && (
        <DownloadModal
          isModalOpen={isModalOpen}
          setIsModalOpen={setIsModalOpen}
          urls={urls}
          defaultWidth={defaultWidth}
          defaultHeight={defaultHeight}
        />
      )}
    </>
  );
};
