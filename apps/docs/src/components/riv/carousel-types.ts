export interface CarouselSlide {
  id: string;
  kicker: string;
  brand?: string;
  title: string;
  lead: string;
  image: string;
  imageAlt: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}
