// Client-safe component map for App Router

import { BYOCClientWrapper, NextjsContentSdkComponent, FEaaSClientWrapper } from '@sitecore-content-sdk/nextjs';
import { Form } from '@sitecore-content-sdk/nextjs';

import * as TestimonialClient from 'src/components/testimonial/TestimonialClient';
import * as StoriesVerticalSliderClient from 'src/components/storiesverticalslider/StoriesVerticalSliderClient';
import * as Navigation from 'src/components/navigation/Navigation';
import * as LinkList from 'src/components/link-list/LinkList';
import * as Link from 'src/components/link/Link';
import * as Image from 'src/components/image/Image';
import * as HeroCarouselClient from 'src/components/hero-carousel/HeroCarouselClient';
import * as HeaderMenu from 'src/components/header/HeaderMenu';
import * as HamburgerToggle from 'src/components/hamburger/Hamburger';
import * as FeaturedInsightsCards from 'src/components/featured-insights-cards/FeaturedInsightsCards';
import * as ContentBlock from 'src/components/content-block/ContentBlock';
import * as CarouselClient from 'src/components/carousel/CarouselClient';
import * as Hamburger from 'src/components/hamburger/Hamburger';
import * as RichText from 'src/components/rich-text/RichText';
import * as GlobalSidebar from 'src/components/hamburger/GlobalSidebar';


export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['BYOCWrapper', BYOCClientWrapper],
  ['FEaaSWrapper', FEaaSClientWrapper],
  ['Form', Form],
  ['TestimonialClient', { ...TestimonialClient }],
  ['StoriesVerticalSliderClient', { ...StoriesVerticalSliderClient }],
  ['Navigation', { ...Navigation }],
  ['LinkList', { ...LinkList }],
  ['Link', { ...Link }],
  ['Image', { ...Image }],
  ['HeroCarouselClient', { ...HeroCarouselClient }],
  ['HeaderMenu', { ...HeaderMenu }],
  ['HamburgerToggle', { ...HamburgerToggle }],
  ['FeaturedInsightsCards', { ...FeaturedInsightsCards }],
  ['ContentBlock', { ...ContentBlock }],
  ['CarouselClient', { ...CarouselClient }],
  ['Hamburger', { ...Hamburger }],
  ['RichText', { ...RichText }],
  ['GlobalSidebar', {...GlobalSidebar}]
]);

export default componentMap;
