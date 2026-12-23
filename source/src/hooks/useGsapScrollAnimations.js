import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers clean GSAP ScrollTrigger animations for headings, texts, images,
 * staggered card groups, and subtle image parallax within a page container.
 * Automatically disables motion when prefers-reduced-motion is active.
 */
export function useGsapScrollAnimations(containerRef, deps = []) {
  useLayoutEffect(() => {
    const root = containerRef?.current;
    if (!root) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Headings: crisp editorial rise
      gsap.utils.toArray('[data-gsap="heading"]', root).forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // Body copy / labels / blocks
      gsap.utils.toArray('[data-gsap="text"]', root).forEach((el) => {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.62,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Images: gentle zoom-settle + fade reveal
      gsap.utils.toArray('[data-gsap="image"]', root).forEach((el) => {
        const img = el.tagName === 'IMG' ? el : el.querySelector('img');
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
        if (img) {
          gsap.from(img, {
            scale: 1.07,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          });
        }
      });

      // Staggered card / list groups
      gsap.utils.toArray('[data-gsap="stagger"]', root).forEach((group) => {
        const items = group.querySelectorAll('[data-gsap-item]');
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.58,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Subtle scrubbed parallax for showcase frames
      gsap.utils.toArray('[data-gsap="parallax"]', root).forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      });
    }, root);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, deps);
}
