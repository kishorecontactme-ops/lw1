import React from "react";
import { ComponentRendering, Placeholder } from "@sitecore-content-sdk/nextjs";
import './Header.css';
import HeaderMenu from "./HeaderMenu";
import GlobeIcon from "./GlobeIcon"



interface HeaderProps {
  rendering: ComponentRendering;
  params?: { [key: string]: string };
}

export const Default =(props: HeaderProps): React.JSX.Element =>{
    return(
        <header id="header" className="global-header">
            <div className="global-header__inner">

        {/* Hamburger */}

        <HeaderMenu/>
        <div className="header-logo"><a href="/">
        <Placeholder
          name="header-logo"
          rendering={props.rendering}
          /></a>
        </div>
        <div className="header-navigation">
        <Placeholder
          name="header-navigation"
          rendering={props.rendering}
          />
        </div>

        <button
          type="button"
          className="toggle search__toggle"
          aria-label="Search"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="30"
            height="30"
            fill="currentColor"
            className="bi bi-search"
            viewBox="0 0 16 16"
          >
            <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
          </svg>
        </button>

        {/* Globe */}
        <GlobeIcon/>

        {/*Hamburger & global-resouces*/}
        <div className="offcanvas__container">
          <div className="offcanvas__inner">
          <Placeholder
          name="global-sidebar"
          rendering={props.rendering}
          />

          <Placeholder
          name="hamburger-menu"
          rendering={props.rendering}
          />

          </div>
        </div>

      </div>
    </header>
    );
}