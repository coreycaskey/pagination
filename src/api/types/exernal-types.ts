export interface ExternalQueryResponse {
  total: number;
  total_pages: number;
  results: ExternalImageResult[];
}

export interface ExternalImageResult {
  id: string;
  alt_description: string;
  urls: ExternalImageUrls;
  likes: number;
  tags: ExternalTag[];
  width: number;
  height: number;
}

export interface ExternalTag {
  type: string;
  title: string;
}

export interface ExternalImageUrls {
  thumb: string;
  small: string;
  regular: string;
  full: string;
}
