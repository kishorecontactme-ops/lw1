import React from 'react';
import { render } from '@testing-library/react';
import { Default } from 'components/title-image-cta/TitleImageCta';
import { ComponentParams, ComponentRendering, Page } from '@sitecore-content-sdk/nextjs';

describe('TitleImageCta Component', () => {
  const mockPage: Page = {
    route: {
      name: 'Test Page',
      displayName: 'Test Page',
      fields: {},
      templates: [],
      placeholders: {},
    },
  } as unknown as Page;

  const mockParams: ComponentParams & {
    RenderingIdentifier?: string;
    styles?: string;
    EnabledPlaceholders?: string;
  } = {
    RenderingIdentifier: 'test-id',
    styles: 'test-style',
  };

  const mockRendering: ComponentRendering = {
    componentName: 'TitleImageCta',
    dataSource: '/sitecore/content/home/title-image-cta',
  } as unknown as ComponentRendering;

  const defaultProps = {
    rendering: mockRendering,
    params: mockParams,
    page: mockPage,
    fields: {
      title: {
        value: 'Test Title',
      },
      description: {
        value: 'Test Description',
      },
      ctaLink: {
        value: {
          href: '/test',
          text: 'Learn More',
          title: 'Learn More Link',
          target: '',
        },
      },
      image: {
        value: {
          src: '/test-image.jpg',
          alt: 'Test Image',
        },
      },
    },
  };

  it('renders the component correctly', () => {
    const { container } = render(<Default {...defaultProps} />);
    expect(container.querySelector('.component.title-image-cta')).toBeInTheDocument();
  });

  it('renders with correct styling classes', () => {
    const { container } = render(<Default {...defaultProps} />);
    const component = container.querySelector('.component.title-image-cta');
    expect(component).toHaveClass('test-style');
  });
});
