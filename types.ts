
export interface SlideContent {
  heading: string;
  summary: string;
}

export interface GeneratedCarouselData {
  title: string;
  slides: SlideContent[];
}

export type CarouselSlideData = {
  type: 'cover';
  image: string;
  title: string;
  heading?: never;
  summary?: never;
} | {
  type: 'content';
  heading: string;
  summary: string;
  image?: never;
  title?: never;
};
