import { ArrowLeft, Mail, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const DeveloperHire = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);

  const setBlobRef =
    (index: number) =>
    (el: HTMLDivElement | null) => {
      blobRefs.current[index] = el;
    };

  useEffect(() => {
    // Ensure scroll to top happens on first render (page load)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  useLayoutEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-animate="intro"]', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('[data-animate="card"]', {
        opacity: 0,
        y: 60,
        duration: 0.9,
        delay: 0.2,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.from('[data-animate="footer"]', {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: 0.6,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const tweens = blobRefs.current.map((blob, index) => {
      if (!blob) return null;
      const xOffset = index % 2 === 0 ? 80 : -90;
      const yOffset = index % 2 === 0 ? -60 : 70;

      return gsap.to(blob, {
        x: xOffset,
        y: yOffset,
        scale: 1.05 + index * 0.03,
        rotate: index % 2 === 0 ? 12 : -10,
        duration: 18 + index * 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    return () => {
      tweens.forEach((tween) => tween?.kill());
    };
  }, []);

  const contactOptions = [
    {
      label: 'Email',
      value: 'skybridgedigitalofficial@gmail.com',
      icon: Mail,
      href: 'mailto:skybridgedigitalofficial@gmail.com',
      helper: 'We reply within 24 hours',
    },
    {
      label: 'WhatsApp',
      value: '+880 1794-985731',
      icon: MessageCircle,
      href: 'https://wa.me/8801794985731',
      helper: 'Instant project discussions',
    },
  ];

  return (
    <div ref={sectionRef} className="min-h-screen bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-70 bg-gradient-to-br from-primary/40 via-slate-900 to-slate-950" />
      <div
        ref={setBlobRef(0)}
        className="absolute -top-32 -right-32 w-[32rem] h-[32rem] bg-primary/30 rounded-full blur-[150px]"
      />
      <div
        ref={setBlobRef(1)}
        className="absolute -bottom-40 -left-40 w-[30rem] h-[30rem] bg-pink-500/25 rounded-full blur-[160px]"
      />
      <div
        ref={setBlobRef(2)}
        className="absolute top-1/4 left-10 w-64 h-64 bg-cyan-500/20 rounded-full blur-[130px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-1 sm:px-6 py-12 space-y-10">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8" data-animate="intro">
          <div className="text-center md:text-left space-y-4">
            <p className="uppercase tracking-[0.3em] text-xs text-white/60">Premium Experience</p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-tight">
              Unlock the Full Skybridge Digital Experience
            </h1>
            <p className="text-white/80 mx-auto md:mx-0 max-w-2xl text-base sm:text-lg">
              Custom development, immersive polish, and white-glove launch support tailored by the Skybridge Digital
              team. Let’s elevate your digital footprint together.
            </p>
          </div>
          <div className="flex justify-center">
            <Sparkles className="w-16 h-16 text-primary/80 md:w-12 md:h-12" />
          </div>
        </div>

        <div className="grid gap-6 md:gap-8 lg:grid-cols-[2fr,1fr] ">
          <div
            data-animate="card"
            className="bg-white/5 border w-full md:w-auto border-white/10 rounded-3xl p-4 sm:p-8 backdrop-blur-xl shadow-[0_20px_80px_rgba(0,0,0,0.45)]"
          >
            <h2 className="text-2xl font-heading font-semibold mb-4">Why partner with Skybridge Digital?</h2>
            <ul className="space-y-4 text-white/80 text-base sm:text-lg">
              <li>• Bespoke UI polish and delightful motion crafted by senior product designers.</li>
              <li>• End-to-end engineering support from concept to production hardening.</li>
              <li>• Priority feedback loops, proactive QA, and launch playbooks tailored to your brand.</li>
            </ul>
            <div className="mt-8 space-y-4">
              {contactOptions.map((option) => {
                const Icon = option.icon;
                return (
                  <a
                    key={option.label}
                    href={option.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/60 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm uppercase tracking-wide text-white/60">{option.label}</p>
                      <p className="text-xl font-semibold">{option.value}</p>
                      <p className="text-sm text-white/60">{option.helper}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div
            data-animate="card"
            className="bg-primary/10 border border-primary/30 rounded-3xl p-4 sm:p-8 backdrop-blur-xl flex flex-col justify-between gap-6"
          >
            <div className="text-center md:text-left space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-primary-foreground/70">Next Steps</p>
              <h3 className="text-2xl font-heading font-semibold text-primary-foreground">Tell us about your vision</h3>
              <p className="text-primary-foreground/80 text-base">
                Share the experience you want to craft. We’ll reply with scope, timelines, and a curated demo to show
                what’s possible.
              </p>
            </div>

            <div className="space-y-3">
              <Button asChild size="lg" className="w-full text-base font-semibold shadow-lg shadow-primary/30">
                <a href="mailto:skybridgedigitalofficial@gmail.com">Email Skybridge Digital</a>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full text-base font-semibold bg-white/20 text-white hover:bg-white/30"
              >
                <a href="https://wa.me/8801794985731" target="_blank" rel="noreferrer">
                  Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div
          data-animate="footer"
          className="flex flex-col gap-6 md:flex-row md:flex-wrap md:items-center md:justify-between border-t border-white/10 pt-8 text-white/70 text-center md:text-left"
        >
          <p className="max-w-2xl text-base mx-auto md:mx-0">
            We believe premium experiences deserve premium care. Skybridge Digital is ready to become your embedded
            product partner—design, engineering, testing, and growth under one roof.
          </p>
          <Button
            asChild
            variant="ghost"
            size="lg"
            className="text-white hover:bg-white/10 hover:text-white w-full md:w-auto justify-center"
          >
            <Link to="/" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Back to main site
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeveloperHire;


