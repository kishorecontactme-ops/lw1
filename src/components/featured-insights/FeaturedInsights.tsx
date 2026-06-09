import {
  ComponentRendering,
  ComponentParams,
  Field,
  Text,
  Placeholder,
} from '@sitecore-content-sdk/nextjs';
import './FeaturedInsights.css';

interface FeaturedInsightsFields {
  SectionTitle: Field<string>;
}

interface FeaturedInsightsProps {
  rendering: ComponentRendering;
  params:    ComponentParams;
  fields:    FeaturedInsightsFields;
}

export const Default = ({ rendering, fields }: FeaturedInsightsProps) => {
  if (!fields) return null;

  return (
    <div className="component sxa-news-insights">
      <div className="component-content">
        <section
          className="news-and-insights news-and-insights--featured-items"
          id="news-and-insights"
        >
          <div className="news-and-insights__row wrapper">

            <div className="news-and-insights__header">
              <h2 className="section-title">Featured Insights</h2>
            </div>

            <div className="section-content">
              <Placeholder
                name="featured-insights-content"
                rendering={rendering}
              />
            </div>

          </div>
        </section>
      </div>
    </div>
  );
};