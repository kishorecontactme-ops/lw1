import {
  ComponentRendering,
  ComponentParams,
  RichTextField,
  Field,
} from '@sitecore-content-sdk/nextjs';

import TestimonialClient from './TestimonialClient';
import { text } from 'stream/consumers';

interface TestimonialFields{
    'Testimonial-Text' : RichTextField;
    Source : Field<string>
}

interface Testimonial{
    id : string;
    fields :TestimonialFields
}

interface TestimonialSlides{
    Slides : Testimonial[]
}

interface TestimonialProps{
    rendering : ComponentRendering;
    params : ComponentParams;
    fields : TestimonialSlides;
}

const extractTestimonial = ( fields  : TestimonialSlides) =>{
    return fields.Slides.map((slide) => ({
        id: slide.id,
        text: (slide.fields['Testimonial-Text'] as {value? : string})?.value || '',
        source: slide.fields.Source?.value || ''
    }));
}

export const Default = ({fields}: TestimonialProps) => {
    if (!fields?.Slides?.length) return null;

    return(
        <TestimonialClient  testimonials={extractTestimonial(fields)}/>
    );
}