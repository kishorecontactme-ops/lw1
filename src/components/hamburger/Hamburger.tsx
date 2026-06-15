'use client';
import { Placeholder, ComponentRendering } from "@sitecore-content-sdk/nextjs";
import { FaLinkedinIn, FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import './Hamburger.css';

interface HamburgerProps {
  rendering: ComponentRendering;
}
export default function Hamburger({ rendering }: HamburgerProps) {
  return (
    <div
      id="navigation-menu"
      className="navigation-menu offcanvas offcanvas__left"
      aria-hidden="true"
      data-module="OffCanvas"
      tabIndex={-1}
    >
      <div className="navigation-menu__inner">

        {/* PRIMARY + SECONDARY NAV — from Sitecore */}
        <Placeholder
          name="hamburger-items"
          rendering={rendering}
        />

        {/* SOCIAL ICONS */}
        <div className="Social-media">
        <nav aria-label="Social media" >
          <ul className="social-follow">
            <li>
              <a href="https://www.linkedin.com/company/latham-&-watkins" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn size={22} />
              </a>
            </li>
            <li>
              <a href="https://twitter.com/lathamwatkins" target="_blank" rel="noopener noreferrer" aria-label="X / Twitter">
                <FaXTwitter size={22} />
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/lathamwatkins" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebook size={22} />
              </a>
            </li>
            <li>
              <a href="https://www.youtube.com/user/lathamwatkinsglobal" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <FaYoutube size={22} />
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/lathamwatkins" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram size={22} />
              </a>
            </li>
          </ul>
        </nav>
       </div>
      </div>
    </div>
  );
}