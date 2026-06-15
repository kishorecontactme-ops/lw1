'use client';





import { useEffect, useMemo, useRef, useState } from 'react';
import './Carousel.css';

interface SlideData {
  id:         string;
  label:      string;
  title:      string;
  buttonText: string;
  buttonHref: string;
  imageSrc:   string;
  imageAlt:   string;
}

interface Props {
  slides: SlideData[];
}

export default function CarouselClient({slides}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating]     = useState(true);
  const [activeIndex, setActiveIndex]     = useState(1);
  const [viewportWidth, setViewportWidth] = useState(0);

  // loopSlides — clone first/last for infinite loop
  const loopSlides = useMemo(() => [
    slides[slides.length - 1],
    ...slides,
    slides[0],
  ], [slides]);

  useEffect(() => {
    const update = () =>
      setViewportWidth(viewportRef.current?.clientWidth || window.innerWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const slideWidth = useMemo(() => {
    if (!viewportWidth) return 1053.33;
    if (viewportWidth <= 1100) return Math.max(320, viewportWidth - 32);
    return Math.min(1053.33, Math.max(780, viewportWidth * 0.67));
  }, [viewportWidth]);

  const gap = viewportWidth <= 1100 ? 0 : 60;

  const translateX = useMemo(() => {
    if (!viewportWidth) return 0;
    if (viewportWidth <= 1100) return -(activeIndex * (slideWidth + gap));
    const centerOffset = (viewportWidth - slideWidth) / 2;
    return centerOffset - activeIndex * (slideWidth + gap);
  }, [activeIndex, viewportWidth, slideWidth, gap]);

  const handleTransitionEnd = () => {
    if (activeIndex === loopSlides.length - 1) {
      setIsAnimating(false); setActiveIndex(1);
    }
    if (activeIndex === 0) {
      setIsAnimating(false); setActiveIndex(loopSlides.length - 2);
    }
  };

  useEffect(() => {
    if (!isAnimating) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setIsAnimating(true))
      );
    }
  }, [isAnimating]);

  return(
    <div className="component sxa-large-content-carousel">
      <div className="component-content ">
        <section className="large-content-carousel">

          <div className="large-content-carousel__viewport" ref={viewportRef}>
            <div
              className="large-content-carousel__track"
              onTransitionEnd={handleTransitionEnd}
              style={{
                ['--slide-width' as string]: `${slideWidth}px`,
                ['--gap' as string]: `${gap}px`,
                transform: `translate3d(${translateX}px,0,0)`,
                transition: isAnimating
                  ? 'transform .45s cubic-bezier(0.22,1,0.36,1)'
                  : 'none',
              }}
            >
              {loopSlides.map((slide, index) => {
                const isActive = index === activeIndex;
                const isPrev   = index === activeIndex - 1;
                const isNext   = index === activeIndex + 1;
                const state    = isActive ? 'active' : isPrev ? 'left' : isNext ? 'right' : '';

                return (
                  <article
                    key={`${slide.id}-${index}`}
                    className={`large-content-slide large-content-slide--${state}`}
                  >
                    <div className="large-content-slide__image">
                      <img src={slide.imageSrc} alt={slide.imageAlt} loading="lazy" />
                    </div>

                    <div className="large-content-slide__overlay">
                      {isActive && (
                        <div className="large-content-slide__content">
                          <div className="large-content-slide__inner">
                            <div className="large-content-slide__label">
                              {slide.label}
                            </div>
                            <h2 className="large-content-slide__title">
                              {slide.title}
                            </h2>
                            <a href={slide.buttonHref} className="large-content-slide__link">
                              {slide.buttonText}
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Arrows */}
          <button
            className="large-content-carousel__arrow large-content-carousel__arrow--prev"
            onClick={() => setActiveIndex((p) => p - 1)}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24">
              <path d="M15 6 L9 12 L15 18" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

          <button
            className="large-content-carousel__arrow large-content-carousel__arrow--next"
            onClick={() => setActiveIndex((p) => p + 1)}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24">
              <path d="M9 6 L15 12 L9 18" fill="none" stroke="currentColor"
                strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>

        </section>
      </div>
    </div>
  );
};