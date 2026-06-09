import { JSX } from 'react';
import {
  NextImage as ContentSdkImage,
  RichText as ContentSdkRichText,
  ImageField,
  Field,
  LinkField,
} from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import { CompatibleLink } from 'components/content-sdk/CompatibleLink';

interface Fields {
  Title?: Field<string>;
  Description?: Field<string>;
  CTALink?: LinkField;
  Image?: ImageField;
  title?: Field<string>;
  description?: Field<string>;
  ctaLink?: LinkField;
  image?: ImageField;
}

type TitleImageCtaProps = ComponentProps & {
  fields: Fields;
};

const TitleImageCta = ({ fields, params }: TitleImageCtaProps): JSX.Element => {
  const { styles, RenderingIdentifier: id } = params;

  if (!fields) {
    return (
      <section className={`component title-image-cta ${styles}`} id={id}>
        <div className="component-content">
          <span className="is-empty-hint">Title Image CTA</span>
        </div>
      </section>
    );
  }

  // Support both capitalized (Sitecore) and lowercase (SDK) field names
  const titleField = fields.Title || fields.title;
  const descriptionField = fields.Description || fields.description;
  const ctaLinkField = fields.CTALink || fields.ctaLink;
  const imageField = fields.Image || fields.image;

  return (
    <section className={`component title-image-cta ${styles}`} id={id}>
      <div className="component-content">
        <div className="container-fluid">
          <div className="row align-items-center">
            {/* Left Column: Title, Description, CTA */}
            <div className="col-md-6 title-cta-content">
              <div className="field-title">
                <h2>
                  <ContentSdkRichText field={titleField} />
                </h2>
              </div>

              <div className="field-description">
                <ContentSdkRichText field={descriptionField} />
              </div>

              <div className="field-cta-link">
                {ctaLinkField && (
                  <CompatibleLink field={ctaLinkField} className="btn btn-primary">
                    {(ctaLinkField?.value as any)?.text || 'Learn More'}
                  </CompatibleLink>
                )}
              </div>
            </div>

            {/* Right Column: Image */}
            <div className="col-md-6 title-cta-image">
              <figure className="field-image">
                <ContentSdkImage field={imageField} />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Default = TitleImageCta;
export default TitleImageCta;
