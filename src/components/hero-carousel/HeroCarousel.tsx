
import {
  ComponentRendering,
  ComponentParams,
  Field,
  ImageField,
  LinkField,
} from '@sitecore-content-sdk/nextjs';
import HeroCarouselClient from './HeroCarouselClient';

interface SlideFields {
  Label: Field<string>;
  Title: Field<string>;
  Summary: Field<string>;
  ButtonLink: LinkField;
  Image: ImageField;
}

interface Slide {
  id: string;
  fields: SlideFields;
}

interface HeroCarouselFields {
  Slides: Slide[];
}

interface HeroCarouselProps {
  rendering: ComponentRendering;
  params: ComponentParams;
  fields: HeroCarouselFields;
}


const extractSlides = (fields: HeroCarouselFields) => {
  return fields.Slides.map((slide) => ({
    id:         slide.id,
    label:      slide.fields.Label?.value            || '',
    title:      slide.fields.Title?.value            || '',
    summary:    slide.fields.Summary?.value          || '',
    buttonText: slide.fields.ButtonLink?.value?.text || 'Read More',
    buttonHref: slide.fields.ButtonLink?.value?.href || '#',
    imageSrc:   (slide.fields.Image?.value as { src?: string })?.src || '',
    imageAlt:   (slide.fields.Image?.value as { alt?: string })?.alt || '',
  }));
};

export const Default = ({ fields }: HeroCarouselProps) => {
  if (!fields?.Slides?.length) return null;
  return <HeroCarouselClient slides={extractSlides(fields)} />;
};
