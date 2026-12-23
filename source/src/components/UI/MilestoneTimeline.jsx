import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Shared one-by-one vertical milestone timeline powered by GSAP ScrollTrigger.
 * Alternates left/right on desktop around a progressive spine and collapses
 * to a left-rail vertical timeline on mobile screens.
 */
export default function MilestoneTimeline({ items = [], cardBackground = '#FFFFFF' }) {
  const timelineRef = useRef(null);

  useLayoutEffect(() => {
    const root = timelineRef.current;
    if (!root) return undefined;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const spineFill = root.querySelector('.milestone-spine-fill');
      if (spineFill) {
        gsap.fromTo(
          spineFill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top 76%',
              end: 'bottom 72%',
              scrub: 0.45,
            },
          }
        );
      }

      const animateRows = (leftOffset, rightOffset) => {
        gsap.utils.toArray('.milestone-row', root).forEach((row) => {
          const isLeft = row.classList.contains('is-left');
          const node = row.querySelector('.milestone-node');
          const card = row.querySelector('.milestone-card-cell');

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: 'top 86%',
              once: true,
            },
          });

          if (node) {
            tl.from(node, {
              scale: 0.6,
              opacity: 0,
              duration: 0.42,
              ease: 'back.out(1.7)',
              clearProps: 'transform,opacity',
            });
          }

          if (card) {
            tl.from(
              card,
              {
                x: isLeft ? leftOffset : rightOffset,
                opacity: 0,
                duration: 0.65,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              node ? '-=0.28' : 0
            );
          }
        });
      };

      mm.add('(min-width: 769px)', () => {
        animateRows(-40, 40);
      });

      mm.add('(max-width: 768px)', () => {
        animateRows(26, 26);
      });
    }, root);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 90);

    return () => {
      clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, [items.length]);

  return (
    <div ref={timelineRef} className="milestone-timeline-wrap">
      <div className="milestone-spine" aria-hidden="true">
        <div className="milestone-spine-fill" />
      </div>

      <div className="milestone-rows">
        {items.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          const stepNum = String(idx + 1).padStart(2, '0');

          return (
            <div
              key={item.step}
              className={`milestone-row ${isLeft ? 'is-left' : 'is-right'}`}
            >
              <div className="milestone-spacer" aria-hidden="true" />

              <div className="milestone-node-cell">
                <span className="milestone-node">{stepNum}</span>
              </div>

              <div className="milestone-card-cell">
                <div
                  className="dept-card"
                  style={{
                    backgroundColor: cardBackground,
                    padding: '18px 20px',
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: '#6B21A8',
                      backgroundColor: '#F3E8FF',
                      padding: '3px 10px',
                      borderRadius: '999px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      marginBottom: '8px',
                    }}
                  >
                    {item.step}
                  </div>
                  <h3 style={{ fontSize: '1.04rem', color: '#18151F', marginBottom: '6px' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', margin: 0, lineHeight: 1.6, color: '#55515D' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .milestone-timeline-wrap {
          position: relative;
          max-width: 960px;
          margin: 0 auto;
        }
        .milestone-spine {
          position: absolute;
          top: 20px;
          bottom: 20px;
          left: 50%;
          width: 2px;
          transform: translateX(-50%);
          background-color: #D1CBD8;
          z-index: 0;
          overflow: hidden;
        }
        .milestone-spine-fill {
          width: 100%;
          height: 100%;
          background-color: #9333EA;
          transform-origin: top center;
        }
        .milestone-rows {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .milestone-row {
          display: grid;
          grid-template-columns: 1fr 56px 1fr;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        .milestone-row.is-left .milestone-card-cell {
          grid-column: 1;
          grid-row: 1;
          padding-right: 12px;
        }
        .milestone-row.is-left .milestone-node-cell {
          grid-column: 2;
          grid-row: 1;
        }
        .milestone-row.is-left .milestone-spacer {
          grid-column: 3;
          grid-row: 1;
        }
        .milestone-row.is-right .milestone-spacer {
          grid-column: 1;
          grid-row: 1;
        }
        .milestone-row.is-right .milestone-node-cell {
          grid-column: 2;
          grid-row: 1;
        }
        .milestone-row.is-right .milestone-card-cell {
          grid-column: 3;
          grid-row: 1;
          padding-left: 12px;
        }
        .milestone-node-cell {
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .milestone-node {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background-color: #FFFFFF;
          border: 2px solid #9333EA;
          color: #9333EA;
          font-size: 0.78rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(24, 21, 31, 0.06);
        }
        @media (max-width: 768px) {
          .milestone-spine {
            left: 19px;
            transform: none;
          }
          .milestone-rows {
            gap: 16px;
          }
          .milestone-row {
            grid-template-columns: 40px 1fr;
            gap: 12px;
          }
          .milestone-spacer {
            display: none !important;
          }
          .milestone-row.is-left .milestone-node-cell,
          .milestone-row.is-right .milestone-node-cell {
            grid-column: 1;
            grid-row: 1;
          }
          .milestone-row.is-left .milestone-card-cell,
          .milestone-row.is-right .milestone-card-cell {
            grid-column: 2;
            grid-row: 1;
            padding: 0;
          }
        }
      `}</style>
    </div>
  );
}
