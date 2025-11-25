import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import CurvedLoop from './CurvedLoop';

const CelebrationLoop = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const card = cardRef.current;
    const label = labelRef.current;
    const heading = headingRef.current;
    const paragraph = paragraphRef.current;

    if (!card || !label || !heading || !paragraph || hasAnimated.current) return;

    // Set initial states
    gsap.set([card, label, heading, paragraph], {
      opacity: 0,
      y: 40,
    });

    // Create IntersectionObserver for scroll-triggered animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;

            // Create timeline for card and text animations
            const tl = gsap.timeline();

            // Animate card container
            tl.to(card, {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: 'power3.out',
            })
              // Animate label
              .to(
                label,
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.6,
                  ease: 'power2.out',
                },
                '-=0.4'
              )
              // Animate heading
              .to(
                heading,
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  ease: 'power2.out',
                },
                '-=0.3'
              )
              // Animate paragraph
              .to(
                paragraph,
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.7,
                  ease: 'power2.out',
                },
                '-=0.4'
              );

            observer.unobserve(card);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px',
      }
    );

    observer.observe(card);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="bg-white text-slate-900 relative">
      {/* Card - Normal flow on mobile, absolute on desktop */}
      <div className="container mx-auto px-4 pt-24 pb-6 md:pb-0">
        <div
          ref={cardRef}
          className="max-w-3xl mx-auto text-center space-y-6 bg-white rounded-3xl px-8 py-10 shadow-elegant relative z-10 md:absolute md:left-1/2 md:-translate-x-1/2 md:-top-12 lg:-top-16 xl:-top-20 2xl:-top-24 md:w-4/5 2xl:scale-110"
        >
          <p
            ref={labelRef}
            className="text-sm font-semibold uppercase tracking-[0.4em] text-primary"
          >
            Since 2010
          </p>
          <h2
            ref={headingRef}
            className="text-4xl md:text-5xl font-heading font-bold text-slate-900"
          >
            Celebrating 13 years of trusted service
          </h2>
          <p ref={paragraphRef} className="text-lg text-slate-600">
            We have partnered with founders, contractors, and established businesses for more than a
            decade, providing tax strategy, accounting, and compliance support that scales with every
            new milestone.
          </p>
        </div>
      </div>

      {/* CurvedLoop - Full width container */}
      <div className="w-full overflow-hidden -mt-64 md:-mt-8 lg:-mt-12 xl:-mt-16 2xl:-mt-20 pb-12 md:pb-20 lg:pb-24 xl:pb-28 2xl:pb-32">
        <div className="bg-primary/5 rounded-[48px] mx-4 md:mx-8 px-6 md:px-12 shadow-elegant/40">
          <CurvedLoop
            marqueeText="celebrating 13 years of service ✦ since 2010 ✦"
            speed={1.5}
            curveAmount={450}
            direction="left"
            interactive={false}
            className="fill-[hsl(var(--primary))]"
            wrapperClassName="h-[260px] md:h-[320px]"
          />
        </div>
      </div>
    </section>
  );
};

export default CelebrationLoop;

