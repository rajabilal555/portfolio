import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// One easing, short durations, a small rise. Motion explains order; it never loops.
const EASE = 'power3.out';
const RISE = 16;

const HERO = '[data-hero], [data-hero-group] > *';
const REVEAL = '[data-reveal]';

const markDone = (els: Element[]) =>
  els.forEach((el) => {
    gsap.set(el, { clearProps: 'opacity,transform' });
    el.classList.add('is-in');
  });

const showAll = () => document.querySelectorAll(`${HERO}, ${REVEAL}`).forEach((el) => el.classList.add('is-in'));

function init() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return showAll();

  try {
    gsap.registerPlugin(ScrollTrigger);

    const hero = gsap.utils.toArray<Element>(HERO);
    if (hero.length) {
      gsap.fromTo(
        hero,
        { opacity: 0, y: RISE },
        { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.06, onComplete: () => markDone(hero) },
      );
    }

    ScrollTrigger.batch(REVEAL, {
      start: 'top 98%',
      once: true,
      onEnter: (batch) =>
        gsap.fromTo(
          batch,
          { opacity: 0, y: RISE },
          { opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: 0.06, overwrite: true, onComplete: () => markDone(batch) },
        ),
    });
  } catch {
    showAll();
  }
}

init();
