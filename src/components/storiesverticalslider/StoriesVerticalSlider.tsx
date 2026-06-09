import { ComponentProps } from "lib/component-props";
import {
  Field,
  ImageField,
  LinkField,
} from "@sitecore-content-sdk/nextjs";
import StoriesVerticalSliderClient from "./StoriesVerticalSliderClient";
import './StoriesVerticalSlider.css'

export interface SlideItem {
  id: string;
  title: string;
  summary: string;
  href: string;
  target: string;
  imageUrl: string;
  imageAlt: string;
}

interface SlideFields {
  Title: Field<string>;
  Summary: Field<string>;
  ButtonLink: LinkField;
  Image: ImageField;
}
 
interface StoriesVerticalSliderFields {
  Slides: Array<{
    id: string;
    fields: SlideFields;
  }>;
}

type StoriesVerticalSliderProps = ComponentProps & {
  fields: StoriesVerticalSliderFields;
};

export default function StoriesVerticalSlider(props: StoriesVerticalSliderProps) {
  const { fields } = props;
 
  if (!fields?.Slides?.length) return null;
  
  const slides: SlideItem[] = fields.Slides.map((slide) => {
    const { Title, Summary, ButtonLink, Image } = slide.fields;

    const linkValue = ButtonLink?.value ?? {};
 
    return {
      id: slide.id,
      title: (Title?.value as string) ?? "",
      summary: (Summary?.value as string) ?? "",
      href: (linkValue as { href?: string }).href ?? "#",
      target: (linkValue as { target?: string }).target ?? "_self",
      imageUrl:
        (Image?.value as { src?: string })?.src ??
        (Image as unknown as { src?: string })?.src ??
        "",
      imageAlt:
        (Image?.value as { alt?: string })?.alt ??
        (Title?.value as string) ??
        "",
    };
  });
 
  return (
    <div className="component sxa-stories-vertical-slider">
      <div className="component-content">
        <StoriesVerticalSliderClient slides={slides} />
      </div>
    </div>
  );
}