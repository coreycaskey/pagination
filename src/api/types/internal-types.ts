export interface InternalQueryResponse {
  totalResults: number;
  totalPages: number;
  results: InternalImageResult[];
}

export interface InternalImageResult {
  imageId: string;
  altText: string;
  urls: InternalImageUrls;
  likes: number;
  tags: InternalTag[];
  defaultWidth: number;
  defaultHeight: number;
}

export interface InternalTag {
  type: string;
  title: string;
}

export interface InternalImageUrls {
  thumbnail: string;
  small: string;
  medium: string;
  large: string;
}

export type InternalImageSizes = keyof InternalImageUrls;

export interface InternalImageResponse {
  imageBlob: Blob;
  localizedImageUrl: string;
}
