// Below are built-in components that are available in the app, it's recommended to keep them as is

import { BYOCServerWrapper, NextjsContentSdkComponent, FEaaSServerWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

// end of built-in components
import * as TitleImageCta from 'src/components/title-image-cta/TitleImageCta';
import * as Title from 'src/components/title/Title';
import * as TestimonialClient from 'src/components/testimonial/TestimonialClient';
import * as Testimonial from 'src/components/testimonial/Testimonial';
import * as StructuredData from 'src/components/structured-data/StructuredData';
import * as StoriesVerticalSliderClient from 'src/components/storiesverticalslider/StoriesVerticalSliderClient';
import * as StoriesVerticalSlider from 'src/components/storiesverticalslider/StoriesVerticalSlider';
import * as RowSplitter from 'src/components/row-splitter/RowSplitter';
import * as RichText from 'src/components/rich-text/RichText';
import * as Promo from 'src/components/promo/Promo';
import * as PartialDesignDynamicPlaceholder from 'src/components/partial-design-dynamic-placeholder/PartialDesignDynamicPlaceholder';
import * as PageContent from 'src/components/page-content/PageContent';
import * as Navigation from 'src/components/navigation/Navigation';
import * as LinkList from 'src/components/link-list/LinkList';
import * as Link from 'src/components/link/Link';
import * as Image from 'src/components/image/Image';
import * as HeroCarouselClient from 'src/components/hero-carousel/HeroCarouselClient';
import * as HeroCarousel from 'src/components/hero-carousel/HeroCarousel';
import * as HeaderMenu from 'src/components/header/HeaderMenu';
import * as Header from 'src/components/header/Header';
import * as GlobeIcon from 'src/components/header/GlobeIcon';
import * as Hamburger from 'src/components/hamburger/Hamburger';
import * as GlobalSidebar from 'src/components/hamburger/GlobalSidebar';
import * as Footer from 'src/components/footer/Footer';
import * as FeaturedInsightsCards from 'src/components/featured-insights-cards/FeaturedInsightsCards';
import * as FeaturedInsights from 'src/components/featured-insights/FeaturedInsights';
import * as ContentBlock from 'src/components/content-block/ContentBlock';
import * as Container from 'src/components/container/Container';
import * as ColumnSplitter from 'src/components/column-splitter/ColumnSplitter';
import * as CarouselClient from 'src/components/carousel/CarouselClient';
import * as Carousel from 'src/components/carousel/Carousel';
import * as SecretGate from 'src/components/auth/SecretGate';

export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCServerWrapper],
  ['FEaaSWrapper', FEaaSServerWrapper],
  ['Form', { ...Form, componentType: 'client' }],
  ['TitleImageCta', { ...TitleImageCta }],
  ['Title', { ...Title }],
  ['TestimonialClient', { ...TestimonialClient, componentType: 'client' }],
  ['Testimonial', { ...Testimonial }],
  ['StructuredData', { ...StructuredData }],
  ['StoriesVerticalSliderClient', { ...StoriesVerticalSliderClient, componentType: 'client' }],
  ['StoriesVerticalSlider', { ...StoriesVerticalSlider }],
  ['RowSplitter', { ...RowSplitter }],
  ['RichText', { ...RichText }],
  ['Promo', { ...Promo }],
  ['PartialDesignDynamicPlaceholder', { ...PartialDesignDynamicPlaceholder }],
  ['PageContent', { ...PageContent }],
  ['Navigation', { ...Navigation, componentType: 'client' }],
  ['LinkList', { ...LinkList, componentType: 'client' }],
  ['Link', { ...Link, componentType: 'client' }],
  ['Image', { ...Image, componentType: 'client' }],
  ['HeroCarouselClient', { ...HeroCarouselClient, componentType: 'client' }],
  ['HeroCarousel', { ...HeroCarousel }],
  ['HeaderMenu', { ...HeaderMenu, componentType: 'client' }],
  ['Header', { ...Header }],
  ['GlobeIcon', { ...GlobeIcon, componentType: 'client' }],
  ['Hamburger', { ...Hamburger }],
  ['GlobalSidebar', { ...GlobalSidebar, componentType: 'client' }],
  ['Footer', { ...Footer }],
  ['FeaturedInsightsCards', { ...FeaturedInsightsCards, componentType: 'client' }],
  ['FeaturedInsights', { ...FeaturedInsights }],
  ['ContentBlock', { ...ContentBlock, componentType: 'client' }],
  ['Container', { ...Container }],
  ['ColumnSplitter', { ...ColumnSplitter }],
  ['CarouselClient', { ...CarouselClient, componentType: 'client' }],
  ['Carousel', { ...Carousel }],
  ['SecretGate', { ...SecretGate, componentType: 'client' }],
]);

export default componentMap;
