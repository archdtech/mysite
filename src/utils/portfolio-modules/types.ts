/**
 * Core types for the portfolio system
 */

export interface PortfolioImage {
  url: string;
  caption: string;
  width?: number;
  height?: number;
}

export type CaptionGenerator = (filename: string) => string;
