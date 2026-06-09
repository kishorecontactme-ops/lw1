'use client';
import {
  ComponentRendering,
  ComponentParams,
  Field,
  ImageField,
  LinkField,
} from '@sitecore-content-sdk/nextjs';


interface CardFields {
  Label:       Field<string>;
  Label2:      Field<string>;
  Title:       Field<string>;
  Summary:     Field<string>;
  ButtonLink:  LinkField;
  Image:       ImageField;
}

interface Card {
  id:     string;
  fields: CardFields;
}

interface FeaturedInsightsCardsFields {
  Slides: Card[];
}

interface FeaturedInsightsCardsProps {
  rendering: ComponentRendering;
  params:    ComponentParams;
  fields:    FeaturedInsightsCardsFields;
}

export const Default = ({ fields }: FeaturedInsightsCardsProps) => {
  if (!fields?.Slides?.length) return null;

  return (
    <div className="news-and-insights__cards">
      {fields.Slides.map((card) => {

        const imageSrc = (card.fields.Image?.value as { src?: string })?.src   || '';
        const imageAlt = (card.fields.Image?.value as { alt?: string })?.alt   || '';
        const href     = (card.fields.ButtonLink?.value as { href?: string })?.href     || '#';
        const target   = (card.fields.ButtonLink?.value as { target?: string })?.target || '';

        return (
          <article className="content-card" key={card.id}>
            <div className="content-card__container">

         
              <div className="content-card__image">
                <div className="aspect-ratio aspect-ratio--2-1">
                  <img src={imageSrc} alt={imageAlt} loading="lazy" />
                </div>
              </div>

 
              <div className="content-card__content">

       
                <div className="content-card__info">
                  <span>{card.fields.Label?.value}</span>
                  <span>{card.fields.Label2?.value}</span>
                </div>

                <div className="content-card__main">

             
                  <h3 className="content-card__title">
                    
                     <a className="content-card__link field-title"
                      href={href}
                      target={target || undefined}
                      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
                    >
                      {card.fields.Title?.value}
                    </a>
                  </h3>

        
                  <div className="content-card__description">
                    {card.fields.Summary?.value}
                  </div>

                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
};  