'use client';

import { useState } from 'react';
import './Testimonial.css';


interface TestimonialData{
    id : string;
    text : string;
    source : string;
}

interface Props {
    testimonials: TestimonialData[]
}

export default function TestimonialClient({testimonials}:Props){
    const [activeIndex, setActiveIndex] = useState(0);

    return(
        <div className="component sxa-testimonial">
      <div className="component-content">
        <section
          className="testimonial-carousel testimonial-carousel--home"
          data-module="TestimonialCarousel"
        >
          <div className="wrapper">
            <div className="swiper-container">
              <div className="swiper-wrapper">

                {testimonials.map((item, index) => (
                  <blockquote
                    key={item.id}
                    className={`testimonial-slide swiper-slide ${
                      index === activeIndex ? 'swiper-slide-active' : ''
                    }`}
                    role="group"
                    aria-label={`${index + 1} / ${testimonials.length}`}
                    aria-hidden={index !== activeIndex}
                  >
                    <div className="testimonial-slide__content wrapper">

                      {/* RichText — use dangerouslySetInnerHTML*/}
                      <div
                        className="testimonial-slide__text field-testimonial-text"                      
                        dangerouslySetInnerHTML={{ __html: item.text }}
                      />

                      <p className="testimonial-slide__attribution field-testimonial-source">
                        {item.source}
                      </p>

                    </div>
                  </blockquote>
                ))}

              </div>

              {/* Dots */}
              <div className="swiper-pagination swiper-pagination-bullets">
                {testimonials.map((item, index) => (
                  <button
                    key={item.id}
                    className={`swiper-pagination__item ${
                      index === activeIndex
                        ? 'swiper-pagination__item--active'
                        : ''
                    }`}
                    aria-label={`Jump to slide ${index + 1}`}
                    aria-pressed={index === activeIndex}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                  >
                    <span className="swiper-pagination__bullet"></span>
                  </button>
                ))}
              </div>

            </div>
          </div>
        </section>
      </div>
    </div>
    );
}