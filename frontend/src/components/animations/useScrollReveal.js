
import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useScrollReveal(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const ctx = gsap.context(() => {

      // Hero entrance
      const heroItems = gsap.utils.toArray(".hero-item");

      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          {
            y: 24,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "all",
          }
        );
      }

      // Hero preview
      const heroPreview = root.querySelector(".hero-preview");

      if (heroPreview) {
        gsap.fromTo(
          heroPreview,
          {
            y: 35,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            delay: 0.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heroPreview,
              start: "top 90%",
              once: true,
            },
          }
        );
      }

      // Standard section reveals
      const revealElements = gsap.utils.toArray(
        ".scroll-reveal",
        root
      );

      revealElements.forEach((element) => {
        gsap.fromTo(
          element,
          {
            y: 28,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Feature cards
      const featureCards = gsap.utils.toArray(
        ".feature-card",
        root
      );

      if (featureCards.length) {
        gsap.fromTo(
          featureCards,
          {
            y: 25,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: featureCards[0],
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      // About cards
      const aboutCards = gsap.utils.toArray(
        ".about-card",
        root
      );

      if (aboutCards.length) {
        gsap.fromTo(
          aboutCards,
          {
            y: 25,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: aboutCards[0],
              start: "top 85%",
              once: true,
            },
          }
        );
      }

    }, root);

    return () => {
      ctx.revert();
    };

  }, [rootRef]);
}
