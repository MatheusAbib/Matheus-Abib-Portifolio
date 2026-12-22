import { PROJECTS } from './projects/projectData';
import { technologyCount } from './Hard-skills';
import React, { useEffect, useRef } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import CurriculumDropdown from './shared/CurriculumDropdown';

const RIBBON_COLORS = [
  'olive',
  'sage',
  'gold',
  'terracotta',
  'wine'
];

const clamp = (value, min, max) => {
  return Math.min(max, Math.max(min, value));
};

const easeInOut = (value) => {
  return value * value * (3 - 2 * value);
};

const createRibbonPath = (index, time, progress) => {
  const offset = index * 92;

  const wave1 = Math.sin(time * 0.72 + index * 0.38);
  const wave2 = Math.cos(time * 0.51 + index * 0.45);
  const wave3 = Math.sin(time * 0.86 + index * 0.32);

  const amplitude = 24 + progress * 54;

  const firstWave = wave1 * amplitude;
  const secondWave = wave2 * amplitude * 0.8;
  const thirdWave = wave3 * amplitude * 0.65;

  return `
    M -650 ${1180 + offset}
    C
      -190 ${870 + offset + firstWave},
      190 ${910 + offset - secondWave},
      480 ${650 + offset + thirdWave}
    C
      790 ${360 + offset + secondWave},
      1010 ${480 + offset - firstWave},
      1220 ${190 + offset + thirdWave}
    C
      1470 ${-100 + offset + firstWave},
      1700 ${-180 + offset - secondWave},
      2150 ${-470 + offset}
  `;
};

const AnimatedRibbons = () => {
  const ribbonsRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const container = ribbonsRef.current;

    if (!container) return;

    const hero = container.closest('.hero');
    const paths = Array.from(
      container.querySelectorAll('.hero-ribbon')
    );

    if (!hero || !paths.length) return;

    const contours = Array.from(container.querySelectorAll('.hero-ribbon-contour'));

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    let currentProgress = 0;
    let targetProgress = 0;
    let currentTime = 0;
    let previousTime = 0;
    let previousScroll = window.scrollY;
    let scrollImpulse = 0;
    let currentImpulse = 0;

    const updateScrollProgress = () => {
      const bounds = hero.getBoundingClientRect();
      const scrollDistance = Math.max(hero.offsetHeight * 0.8, 1);

      targetProgress = clamp(
        -bounds.top / scrollDistance,
        0,
        1
      );
    };

    const updateAnimation = (timestamp = 0) => {
      const deltaTime = previousTime
        ? Math.min((timestamp - previousTime) / 16.67, 2)
        : 1;

      previousTime = timestamp;

      const bounds = hero.getBoundingClientRect();

      const visible =
        bounds.bottom > 0 &&
        bounds.top < window.innerHeight;

      if (visible) {
        const smoothness = Math.min(0.065 * deltaTime, 1);

        currentProgress +=
          (targetProgress - currentProgress) * smoothness;

        currentImpulse +=
          (scrollImpulse - currentImpulse) *
          Math.min(0.075 * deltaTime, 1);

        scrollImpulse *= Math.pow(0.88, deltaTime);

        const progress = reducedMotion.matches ? 0 : easeInOut(currentProgress);

        if (reducedMotion.matches) {
          currentTime = 0;
          currentImpulse = 0;
        } else {
          currentTime +=
            (0.018 + Math.abs(currentImpulse) * 0.0003) *
            deltaTime;
        }

        const expansion = progress;

        const scaleX = 1 + expansion * 1.8;
        const scaleY = 1 + expansion * 1.15;

const translateX =
  -expansion * 12 +
  Math.sin(currentTime * 0.4) * 2;

const translateY =
  reducedMotion.matches ? 0 : Math.cos(currentTime * 0.35) * 2;

        container.style.transform = `
          translate3d(${translateX}%, ${translateY}%, 0)
          scale(${scaleX}, ${scaleY})
        `;

        paths.forEach((path, index) => {
          const width =
            120 +
            expansion * 310 +
            Math.sin(currentTime * 0.6 + index * 0.5) * 7;

          path.setAttribute(
            'stroke-width',
            String(width)
          );

          path.setAttribute(
            'd',
            createRibbonPath(
              index,
              currentTime + currentImpulse * 0.015,
              expansion
            )
          );
        });

        contours.forEach((path, index) => {
          path.setAttribute('d', createRibbonPath(0, currentTime + currentImpulse * 0.015, expansion));
          path.setAttribute('transform', `translate(0, ${-76 - expansion * 155 - index * 18})`);
        });
      }

      animationRef.current = requestAnimationFrame(updateAnimation);
    };

    const handleScroll = () => {
      const currentScroll = window.scrollY;
      const delta = currentScroll - previousScroll;

      previousScroll = currentScroll;

      scrollImpulse = clamp(
        scrollImpulse + delta * 0.12,
        -35,
        35
      );

      updateScrollProgress();
    };

    const handleMotionChange = () => {
      currentTime = 0;
      currentImpulse = 0;
      scrollImpulse = 0;
      previousTime = 0;
      updateScrollProgress();
    };

    updateScrollProgress();

    window.addEventListener('scroll', handleScroll, {
      passive: true
    });

    window.addEventListener('resize', updateScrollProgress);

    reducedMotion.addEventListener(
      'change',
      handleMotionChange
    );

    animationRef.current = requestAnimationFrame(
      updateAnimation
    );

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollProgress);

      reducedMotion.removeEventListener(
        'change',
        handleMotionChange
      );

      cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
      <div
        className="hero-ribbons"
        ref={ribbonsRef}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          {[0, 1, 2].map(index => (
            <path key={index} className="hero-ribbon-contour" d={createRibbonPath(0, 0, 0)} transform={`translate(0, ${-76 - index * 18})`} />
          ))}
          {RIBBON_COLORS.map((color, index) => (
            <path
              key={color}
              className={`hero-ribbon hero-ribbon-${color}`}
              d={createRibbonPath(index, 0, 0)}
              strokeWidth="120"
            />
          ))}
        </svg>
      </div>

  );
};

const StatValue = ({ value }) => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!node || motion.matches) return;

    let frame;
    const start = performance.now();
    const tick = now => {
      const progress = motion.matches ? 1 : clamp((now - start) / 900, 0, 1);
      const count = Math.round(Number(value) * (1 - (1 - progress) ** 2));
      node.textContent = String(count).padStart(value.length, '0');
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    tick(start);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <strong ref={ref} aria-hidden="true">{value}</strong>;
};

const Inicio = () => {
  const { t, toggleLanguage } = useTranslation();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);

    if (!element) return;

    const header = document.getElementById('header');
    const headerHeight = header?.offsetHeight || 80;

    const position =
      element.getBoundingClientRect().top +
      window.scrollY -
      headerHeight -
      28;

    window.scrollTo({
      top: Math.max(0, position),
      behavior: 'smooth'
    });
  };

  return (
    <section id="hero" className="hero" aria-labelledby="hero-name">
      <AnimatedRibbons />
      <div className="hero-veil" aria-hidden="true" />
      <div className="hero-graphics" aria-hidden="true">
        <span className="hero-grid-crosses" />
        <span className="hero-dot-texture" />
        <span className="hero-frame" />
        <span className="hero-ruler hero-ruler-horizontal" />
        <span className="hero-ruler hero-ruler-vertical" />
      </div>
      <div className="hero-container">
        <div className="hero-top">
          <button type="button" className="hero-language" onClick={toggleLanguage} aria-label={t('btn_translate')}>
            <i className="bi bi-translate" aria-hidden="true" /> {t('hero_language_label')}
          </button>
        </div>
        <div className="hero-introduction">
          <p className="hero-role"><span aria-hidden="true" />{t('hero_role')}</p>
          <h1 id="hero-name">{t('hero_name').split(' ').map((part, index) => <span key={index}>{part}</span>)}</h1>
          <div className="hero-details">
            <ul className="hero-specialties">
              {['hero_tag_full_stack', 'hero_tag_uiux', 'hero_tag_systems', 'hero_tag_ai'].map(key => <li key={key}>{t(key)}</li>)}
            </ul>
          </div>
          <div className="hero-actions">
            <CurriculumDropdown direction="down" />
            <button type="button" className="hero-projects" onClick={() => scrollToSection('portfolio')}>
              <i className="bi bi-folder" aria-hidden="true" /> {t('menu_projects')}
            </button>
            <button type="button" className="hero-contact" onClick={() => scrollToSection('form-section')}>
              <i className="bi bi-envelope" aria-hidden="true" /> {t('menu_contact')}
            </button>
          </div>
        </div>
        <div className="hero-stats">
          {[
            { value: String(PROJECTS.length).padStart(2, '0'), label: t('hero_stat_projects'), id: 'portfolio' },
            { value: String(technologyCount).padStart(2, '0'), label: t('hero_stat_tech'), id: 'skills' },
            { value: '01', label: t('hero_stat_publications'), id: 'publicacao' }
          ].map((stat) => (
            <button type="button" className="hero-stat" aria-label={`${Number(stat.value)} ${stat.label}`} key={stat.id} onClick={() => scrollToSection(stat.id)}>
              <StatValue value={stat.value} /><span>{stat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Inicio;
