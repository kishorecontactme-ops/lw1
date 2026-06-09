'use client';

import { useEffect, useState } from 'react';




import './HeroCarousel.css';

interface SlideData {
  id: string;
  label: string;
  title: string;
  summary: string;
  buttonText: string;
  buttonHref: string;
  imageSrc: string;
  imageAlt: string;
}

interface HeroCarouselClientProps {
  slides: SlideData[];
}

export default function HeroCarouselClient({ slides }: HeroCarouselClientProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || slides.length === 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  return (
    <div className="component sxa-featured-content-hero">
      <div className="component-content">
        <section className="hero-carousel">

          {slides.map((slide, index) => (
            <article
              key={slide.id}
              className={`hero-slide swiper-slide ${
                index === activeIndex ? 'swiper-slide-active' : ''
              }`}
            >
              {/* IMAGE */}
              <div className="hero-slide__image background">
                <img src={slide.imageSrc} alt={slide.imageAlt} />
              </div>

              {/* CONTENT */}
              <div className="hero-slide__content wrapper">
                <div className="label">{slide.label}</div>
                <h2 className="title">{slide.title}</h2>
                <div className="summary"><p>{slide.summary}</p></div>
                <a href={slide.buttonHref} className="link">
                  {slide.buttonText}
                </a>
              </div>
            </article>
          ))}

          {/* CONTROLS */}
          <div className="swiper-controls">
            <button
              type="button"
              className="swiper-pause"
              onClick={() => setIsPaused((prev) => !prev)}
            >
              {isPaused ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"
                  fill="currentColor" viewBox="0 0 16 16">
                  <path d="M10.804 8 5.5 11.633V4.367z"/>
                  <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m15 0A7 7 0 1 0 1 8a7 7 0 0 0 14 0"/>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30"
                  fill="currentColor" viewBox="0 0 16 16">
                  <path d="M5.5 3.5A.5.5 0 0 1 6 4v8a.5.5 0 0 1-1 0V4a.5.5 0 0 1 .5-.5m5 0A.5.5 0 0 1 11 4v8a.5.5 0 0 1-1 0V4a.5.5 0 0 1 .5-.5"/>
                  <path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m15 0A7 7 0 1 0 1 8a7 7 0 0 0 14 0"/>
                </svg>
              )}
            </button>

            <div className="swiper-pagination">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  className={`swiper-pagination__item ${
                    index === activeIndex
                      ? 'swiper-pagination__item--active'
                      : ''
                  }`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="swiper-pagination__bullet"></span>
                </button>
              ))}
            </div>
          </div>

        </section>
      </div>
    </div>
  );
}