import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import ProjectCard from './ProjectCard';

const getRelativePosition = (index, activeIndex, length) => {
  if (length <= 1) return 0;

  let difference = index - activeIndex;

  if (difference > length / 2) {
    difference -= length;
  }

  if (difference < -length / 2) {
    difference += length;
  }

  return difference;
};

export default function ProjectCarousel({ projects: filteredProjects }) {
  const { t } = useTranslation();

  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselHeight, setCarouselHeight] = useState(0);
  const activeSlideRef = useRef(null);

  const touchStartXRef = useRef(null);
  const touchStartYRef = useRef(null);


  const totalProjects = filteredProjects.length;
  useEffect(() => {
    const activeSlide = activeSlideRef.current;

    if (!activeSlide) return;

    const updateHeight = () => {
      const height = activeSlide.offsetHeight;

      if (height > 0) {
        setCarouselHeight(Math.ceil(height) + 8);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);

    observer.observe(activeSlide);

    return () => {
      observer.disconnect();
    };
  }, [activeIndex, filteredProjects]);

  const goToProject = (index) => {
    if (!totalProjects) return;

    setActiveIndex(
      ((index % totalProjects) + totalProjects) % totalProjects
    );
  };

  const goToPrevious = () => goToProject(activeIndex - 1);
  const goToNext = () => goToProject(activeIndex + 1);

  const openProject = (project) => {
    if (!project.live) return;

    window.open(project.live, '_blank', 'noopener,noreferrer');
  };

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0].clientX;
    touchStartYRef.current = event.touches[0].clientY;
  };

  const handleTouchEnd = (event) => {
    if (
      touchStartXRef.current === null ||
      touchStartYRef.current === null
    ) {
      return;
    }

    const differenceX =
      event.changedTouches[0].clientX - touchStartXRef.current;

    const differenceY =
      event.changedTouches[0].clientY - touchStartYRef.current;

    if (
      Math.abs(differenceX) > 55 &&
      Math.abs(differenceX) > Math.abs(differenceY) * 1.3
    ) {
      if (differenceX < 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goToPrevious();
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goToNext();
    }
  };

  return (
    <div className="portfolio-showcase">
      <div className="portfolio-showcase-heading">
        <div className="portfolio-showcase-heading-left">
          <span className="portfolio-showcase-eyebrow">
            {t('portfolio_showcase_eyebrow')}
          </span>

          <div className="portfolio-showcase-count">
            <span className="portfolio-current-number">
              {String(activeIndex + 1).padStart(2, '0')}
            </span>

            <span className="portfolio-count-separator">/</span>

            <span className="portfolio-total-number">
              {String(totalProjects).padStart(2, '0')}
            </span>
          </div>
        </div>

      </div>

      <div
        className="portfolio-carousel"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-roledescription={t('portfolio_carousel')}
        aria-label={t('portfolio_title')}
      >
        <div
          className="portfolio-carousel-track"
          style={carouselHeight > 0 ? { height: carouselHeight } : undefined}
        >
          {filteredProjects.map((project, index) => {
            const relativePosition = getRelativePosition(
              index,
              activeIndex,
              totalProjects
            );

            const isActive = relativePosition === 0;
            const isPrevious = relativePosition === -1;
            const isNext = relativePosition === 1;
            const isVisible = isActive || isPrevious || isNext;

            const positionClass = isActive
              ? 'is-active'
              : isPrevious
                ? 'is-previous'
                : isNext
                  ? 'is-next'
                  : relativePosition < 0
                    ? 'is-hidden-left'
                    : 'is-hidden-right';

            return (
              <article
                key={project.id}
                ref={isActive ? activeSlideRef : null}
                className={`portfolio-slide ${positionClass}`}
                aria-hidden={!isActive}
                onClick={() => {
                  if (isActive) {
                    openProject(project);
                  } else if (isVisible) {
                    goToProject(index);
                  }
                }}
              >
                <ProjectCard project={project} isActive={isActive} eager={isVisible} />
              </article>
            );
          })}
        </div>

        <div className="portfolio-navigation portfolio-navigation-sides">
          <button
            type="button"
            className="portfolio-nav-button portfolio-nav-prev"
            onClick={goToPrevious}
            disabled={totalProjects <= 1}
            aria-label={t('portfolio_previous')}
          >
            <i className="bi bi-arrow-left"></i>
          </button>

          <button
            type="button"
            className="portfolio-nav-button portfolio-nav-next"
            onClick={goToNext}
            disabled={totalProjects <= 1}
            aria-label={t('portfolio_next')}
          >
            <i className="bi bi-arrow-right"></i>
          </button>
        </div>
      </div>
      <div className="portfolio-carousel-footer">
        <div className="portfolio-pagination">
          {filteredProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              className={`portfolio-pagination-dot ${index === activeIndex ? 'is-active' : ''
                }`}
              onClick={() => goToProject(index)}
              aria-label={t(project.title_key)}
            ></button>
          ))}
        </div>
      </div>
    </div>
  );

}