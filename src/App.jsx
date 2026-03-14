import { useState, useCallback, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative, Keyboard, Mousewheel } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-creative';

import slidesData from './data/slidesData';
import CoverSlide from './components/CoverSlide/CoverSlide';
import Slide from './components/Slide/Slide';
import SummarySlide from './components/SummarySlide/SummarySlide';
import './App.css';

function renderSlide(slide, isActive) {
  switch (slide.type) {
    case 'cover':
      return <CoverSlide data={slide} isActive={isActive} />;
    case 'summary':
      return <SummarySlide data={slide} isActive={isActive} />;
    default:
      return <Slide data={slide} isActive={isActive} />;
  }
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [swiperRef, setSwiperRef] = useState(null);

  const handleSlideChange = useCallback((swiper) => {
    setActiveIndex(swiper.activeIndex);
  }, []);

  const goTo = useCallback(
    (index) => {
      if (swiperRef) swiperRef.slideTo(index);
    },
    [swiperRef],
  );

  useEffect(() => {
    const handleKey = (e) => {
      if (!swiperRef) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        swiperRef.slideNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        swiperRef.slidePrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [swiperRef]);

  return (
    <div className="app">
      <div className="bg-gradient" />

      <Swiper
        modules={[EffectCreative, Keyboard, Mousewheel]}
        effect="creative"
        creativeEffect={{
          prev: { translate: ['-120%', 0, -500], opacity: 0 },
          next: { translate: ['120%', 0, -500], opacity: 0 },
        }}
        speed={600}
        keyboard={{ enabled: true }}
        mousewheel={{ forceToAxis: true, sensitivity: 1 }}
        onSwiper={setSwiperRef}
        onSlideChange={handleSlideChange}
        className="main-swiper"
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            {renderSlide(slide, activeIndex === index)}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Progress bar */}
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${((activeIndex + 1) / slidesData.length) * 100}%`,
          }}
        />
      </div>

      {/* Pagination dots */}
      <div className="pagination">
        {slidesData.map((slide, index) => (
          <button
            key={slide.id}
            className={`dot ${activeIndex === index ? 'active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="slide-counter">
        {activeIndex + 1} / {slidesData.length}
      </div>

      {/* Nav arrows */}
      {activeIndex > 0 && (
        <button
          className="nav-arrow nav-prev"
          onClick={() => swiperRef?.slidePrev()}
          aria-label="Previous slide"
        >
          ‹
        </button>
      )}
      {activeIndex < slidesData.length - 1 && (
        <button
          className="nav-arrow nav-next"
          onClick={() => swiperRef?.slideNext()}
          aria-label="Next slide"
        >
          ›
        </button>
      )}
    </div>
  );
}
