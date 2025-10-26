// Portfolio type definitions

export interface PortfolioImage {
  url: string;
  caption: string;
  width?: number;
  height?: number;
}

export interface FolderCaptionGenerator {
  (filename: string): string;
}

export interface PortfolioFolder {
  id: string;
  displayName: string;
  captionGenerator?: FolderCaptionGenerator;
}
