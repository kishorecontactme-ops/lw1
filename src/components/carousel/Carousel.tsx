



import {
  ComponentRendering,
  ComponentParams,
  Field,
  ImageField,
  LinkField,
} from '@sitecore-content-sdk/nextjs';
import CarouselClient from './CarouselClient';

interface SlideFields {
  Label: Field<string>;
  Title: Field<string>;
  ButtonLink: LinkField;
  Image: ImageField;
}

interface Slide {
  id: string;
  fields: SlideFields;
}

interface CarouselFields {
  Slides: Slide[];
}

interface CarouselProps {
  rendering: ComponentRendering;
  params: ComponentParams;
  fields: CarouselFields;
}


const extractSlides = (fields: CarouselFields) => {
  return fields.Slides.map((slide) => ({
    id:         slide.id,
    label:      slide.fields.Label?.value            || '',
    title:      slide.fields.Title?.value            || '',
    buttonText: slide.fields.ButtonLink?.value?.text || 'Read More',
    buttonHref: slide.fields.ButtonLink?.value?.href || '#',
    imageSrc:   (slide.fields.Image?.value as { src?: string })?.src || '',
    imageAlt:   (slide.fields.Image?.value as { alt?: string })?.alt || '',
  }));
};

export const Default = ({ fields }: CarouselProps) => {
  if (!fields?.Slides?.length) return null;
  return <CarouselClient slides={extractSlides(fields)} />;
};
