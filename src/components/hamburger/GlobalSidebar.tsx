'use client';

import React from 'react';
import { Text, LinkField, TextField } from '@sitecore-content-sdk/nextjs';
import { ComponentProps } from 'lib/component-props';
import './GlobalSidebar.css'

interface GlobalSidebarProps extends ComponentProps {
  fields: {
    data: {
      datasource: {
        titleField: {
          jsonValue: TextField;
        };
        children: {
          results: Array<{
            name: string;
            linkField: {
              jsonValue: LinkField;
            };
          }>;
        };
      };
    };
  };
}

const GlobalSidebarItem = ({
  index,
  total,
  field,
  name,

}: {
  index: number;
  total: number;
  field: LinkField;
  name: string;

}) => {
  const href = field.value?.href ?? '';
  const linkText = field.value?.text ?? '';


  const classNames = [
    name.toLowerCase(),
    `item${index}`,
    index % 2 === 0 ? 'odd' : 'even',
    index === 0 ? 'first' : '',
    index === total - 1 ? 'last' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={classNames}>
      <a
        href={href} className={index === 0 ? 'active' : ''}>
        <span className="label">{name}</span>
        <span className="lang">{linkText}</span>
      </a>
    </li>
  );
};

export const Default = ({ params, fields }: GlobalSidebarProps) => {
  const datasource = fields?.data?.datasource;
  const styles = `component link-list ${params.styles || ''}`.trim();
  const id = params.RenderingIdentifier;

  const renderContent = () => {
    if (!datasource) {
      return null;
    }

    const links = datasource.children.results
      .filter((element) => element?.linkField?.jsonValue)
      .map((element, index) => (
        <GlobalSidebarItem
          key={element.name}
          index={index}
          total={datasource.children.results.length}
          field={element.linkField.jsonValue}
          name={element.name}
        />
      ));

    return (
      <>
        {datasource.titleField?.jsonValue?.value && (
          <Text tag="h3" field={datasource.titleField.jsonValue} />
        )}
        <ul className="links">{links}</ul>
      </>
    );
  };

  return (
    <div
      className={`language-resources offcanvas offcanvas__right ${styles}`}
      id="language-resources"
      aria-hidden="true"
      data-module="OffCanvas"
      tabIndex={-1}
    >
      <div className="language-resources__inner">
        <div className="component-content">{renderContent()}</div>
      </div>
    </div>
  );
};