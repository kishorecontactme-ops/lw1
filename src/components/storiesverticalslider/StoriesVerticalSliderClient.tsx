"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import "./StoriesVerticalSlider.css";
import type { SlideItem } from "./StoriesVerticalSlider";

interface Props {
  slides: SlideItem[];
}

export default function StoriesVerticalSliderClient({ slides }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const changeSlide = useCallback(
    (newIndex: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setActiveIndex(newIndex);
      timerRef.current = setTimeout(() => setIsAnimating(false), 700);
    },
    [isAnimating]
  );

  const nextSlide = useCallback(() => {
    changeSlide(activeIndex === slides.length - 1 ? 0 : activeIndex + 1);
  }, [activeIndex, slides.length, changeSlide]);

  const prevSlide = useCallback(() => {
    changeSlide(activeIndex === 0 ? slides.length - 1 : activeIndex - 1);
  }, [activeIndex, slides.length, changeSlide]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") nextSlide();
      if (e.key === "ArrowUp") prevSlide();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextSlide, prevSlide]);

  // Cleanup timer on unmount
  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  const activeSlide = slides[activeIndex];

  const inactiveTitles: SlideItem[] = [];
  for (let i = 1; i < slides.length; i++) {
    inactiveTitles.push(slides[(activeIndex + i) % slides.length]);
  }

  return (
    <section className="stories-vertical-slider" aria-label="Our Stories slider">

  
      <div className="stories-vertical-slider__label" aria-hidden="true">
        <h2 className="field-title">Our Stories</h2>
      </div>


      <div className="stories-vertical-slider__images" aria-hidden="true">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`stories-image${index === activeIndex ? " stories-image--active" : ""}`}
          >
            {slide.imageUrl && (
              <img src={slide.imageUrl} alt={slide.imageAlt} />
            )}
          </div>
        ))}
      </div>


      <div className="stories-vertical-slider__right">

    
        <div className="stories-titles-track" aria-hidden="true">
          {inactiveTitles.map((slide, i) => (
            <div
              key={`${slide.id}-${i}`}
              className="stories-title"
            >
              {slide.title}
            </div>
          ))}
        </div>

        {/* Active card */}
        <div className="stories-active-card" role="region" aria-live="polite">
          <div className="stories-active-card__content">
  
            <h3>
              <a
                href={activeSlide.href}
                target={activeSlide.target}
                rel={activeSlide.target === "_blank" ? "noopener noreferrer" : undefined}
                className="stories-active-card__link"
              >
                {activeSlide.title}
              </a>
            </h3>
            <p>{activeSlide.summary}</p>
          </div>

  
          <div className="stories-controls" aria-label="Slide navigation">
            <button
              onClick={nextSlide}
              aria-label="Next story"
              disabled={isAnimating}
            >
  
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 9l8 8 8-8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              onClick={prevSlide}
              aria-label="Previous story"
              disabled={isAnimating}
            >
          
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 15l8-8 8 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

    </section>
  );
}