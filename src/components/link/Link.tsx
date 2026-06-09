'use client';
import React from "react";
import { Link, LinkField } from "@sitecore-content-sdk/nextjs";
import { ComponentProps } from "lib/component-props";
import './Link.css';

interface LinkButtonFields {
  Link: LinkField;
}

interface LinkButtonProps extends ComponentProps {
  fields: LinkButtonFields;
}

export const Default = ({ fields, params }: LinkButtonProps) => {
  const link = fields?.Link?.value;

  if (!link) return null;

  const cssStyles = params?.styles || '';

  return (
    <div className={`link-button ${cssStyles}`.trim()}>
      <a
        href={link.href}
        className="cta-link"
      >
        {link.text}
      </a>
    </div>
  );
};