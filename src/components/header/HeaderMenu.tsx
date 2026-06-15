'use client';

import React, { useState, useEffect } from "react";



export default function HeaderMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    const panel = document.getElementById('navigation-menu');
    const globalSidebar = document.getElementById('language-resources');
    if (!panel) return;

    const nextState = !isMenuOpen;
    setIsMenuOpen(nextState);

    panel.classList.toggle('active', nextState);
    panel.setAttribute('aria-hidden', String(!nextState));
    globalSidebar?.classList.remove('active');
    globalSidebar?.setAttribute('aria-hidden', 'True');
    window.dispatchEvent(new Event('closeGlobal'));
    document.body.classList.toggle('nav-open', nextState);
  };


  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) toggleMenu();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isMenuOpen]);

  useEffect(() => {
    return () => {
      document.body.classList.remove('nav-open');
    };
  }, []);

  useEffect(() => {
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  window.addEventListener('closeHamburger', closeMenu);

  return () => {
    window.removeEventListener('closeHamburger', closeMenu);
  };
}, []);

  return (
    <button
      type="button"
      className="toggle menu__toggle"
      aria-label={isMenuOpen ? "Close Menu" : "Open Menu"}
      aria-expanded={isMenuOpen}
      aria-controls="navigation-menu"
      onClick={toggleMenu}
    >
      {!isMenuOpen ? (
        <span className="icon default">
          <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" fill="currentColor" viewBox="0 0 16 16">
            <path
              fillRule="evenodd"
              d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
            />
          </svg>
        </span>
      ) : (
        <span className="icon close">
          <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" viewBox="0 0 16 16">
            <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z" />
          </svg>
        </span>
      )}
    </button>
  );
}
