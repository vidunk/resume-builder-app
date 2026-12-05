import { PageMode } from '../../models/resume.model';

// A CSS pixel is 1/96 inch, so this turns millimetres into screen pixels.
export const MM_TO_PX = 96 / 25.4;

export const A4_WIDTH_MM = 210;
export const A4_WIDTH_PX = A4_WIDTH_MM * MM_TO_PX;

export const A4_HEIGHT_MM = 297;
export const A4_HEIGHT_PX = A4_HEIGHT_MM * MM_TO_PX;

// The same margin is used on screen and in the printed PDF,
// so what you see in the preview is what you get when you print.
export const PAGE_MARGIN_MM: Record<PageMode, number> = {
  one: 9,
  two: 12
};

// When fitting to one page we shrink the text, but never below this.
// Anything smaller is hard to read, and recruiters will skip it.
export const MIN_READABLE_FONT_PX = 9.5;
