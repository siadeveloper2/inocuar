import './sector-preview';

const preference = matchMedia('(prefers-reduced-motion: reduce)');
const root = document.documentElement;
let motionController: AbortController | undefined;
let revealObserver: IntersectionObserver | undefined;
let sceneObserver: IntersectionObserver | undefined;

// Interior pages use the same motion vocabulary with their own content hierarchy.
const interiorReveals: Record<string, string> = {
  '.catalog-grid .service-card': 'service',
  '.activity-list li': 'row',
  '.values-editorial article': 'row',
  '.report-deliverables li': 'row',
  '.contact-editorial > a': 'row',
  '.editorial-faq details': 'row',
  '.related-grid > div': 'service',
};

for (const [selector, animation] of Object.entries(interiorReveals)) {
  document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    element.dataset.reveal = animation;
  });
}

const wordHeading = document.querySelector<HTMLElement>('[data-scroll-words]');
if (wordHeading) {
  const words = wordHeading.textContent?.trim().split(/\s+/) || [];
  wordHeading.replaceChildren();
  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.textContent = word;
    wordHeading.append(span);
    if (index < words.length - 1) wordHeading.append(' ');
  });
}

const clamp = (value: number) => Math.max(0, Math.min(1, value));

function initializeMotion() {
  motionController?.abort();
  revealObserver?.disconnect();
  sceneObserver?.disconnect();
  root.classList.remove('motion-enabled');

  const scenes = [...document.querySelectorAll<HTMLElement>('[data-scroll-scene]')];
  const opening = document.querySelector<HTMLElement>('[data-opening-photo]');
  const words = [...document.querySelectorAll<HTMLElement>('[data-scroll-words] > span')];

  if (preference.matches || !('IntersectionObserver' in window)) {
    scenes.forEach((scene) => scene.removeAttribute('style'));
    words.forEach((word) => word.style.removeProperty('--word-alpha'));
    if (opening) opening.style.transform = '';
    return;
  }

  motionController = new AbortController();
  const { signal } = motionController;
  const activeScenes = new Set<HTMLElement>();
  const revealTargets = new Map<Element, HTMLElement[]>();

  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          revealTargets.get(entry.target)?.forEach((element) => {
            element.classList.add('is-visible');
          });
          revealObserver?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
  );

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((element) => {
    // Observe the layout container of clipped titles, whose visible area starts at zero.
    const target = element.dataset.reveal === 'lines' ? element.parentElement || element : element;
    const children = revealTargets.get(target) || [];
    children.push(element);
    revealTargets.set(target, children);
    revealObserver?.observe(target);
  });
  root.classList.add('motion-enabled');

  let framePending = false;
  let openingVisible = true;

  const update = () => {
    framePending = false;
    const viewportHeight = innerHeight;
    const measurements = [...activeScenes].map((scene) => ({
      scene,
      rect: scene.getBoundingClientRect(),
    }));

    if (opening && openingVisible) {
      const progress = clamp(scrollY / viewportHeight);
      opening.style.transform = `translateY(${progress * 55}px) rotate(${-8 + progress * 5}deg)`;
    }

    for (const { scene, rect } of measurements) {
      const progress = clamp(
        (viewportHeight * 0.75 - rect.top) / (rect.height - viewportHeight * 0.25),
      );

      if (scene.dataset.scrollScene === 'critical') {
        const eased = progress * progress * (3 - 2 * progress);
        scene.style.setProperty('--photo-inset', `${(1 - eased) * 10}%`);
        scene.style.setProperty('--photo-radius', `${40 + (1 - eased) * 240}px`);
        scene.style.setProperty('--photo-scale', `${1.13 - eased * 0.13}`);
        words.forEach((word, index) => {
          const wordProgress = clamp(progress * (words.length + 1) - index);
          word.style.setProperty('--word-alpha', `${0.62 + wordProgress * 0.38}`);
        });
      }

      if (scene.dataset.scrollScene === 'delivery') {
        scene.style.setProperty('--document-angle', `${18 - progress * 20}deg`);
        scene.style.setProperty('--paper-angle', `${-9 + progress * 8}deg`);
      }

      if (scene.dataset.scrollScene === 'photo') {
        const photoProgress = clamp((viewportHeight - rect.top) / (viewportHeight + rect.height));
        scene.style.setProperty('--media-shift', `${(0.5 - photoProgress) * 22}px`);
        scene.style.setProperty('--media-scale', '1.08');
      }
    }
  };

  const schedule = () => {
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(update);
    }
  };

  sceneObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        if (element === opening) openingVisible = entry.isIntersecting;
        else if (entry.isIntersecting) activeScenes.add(element);
        else activeScenes.delete(element);
      }
      schedule();
    },
    { rootMargin: '150px' },
  );

  scenes.forEach((scene) => sceneObserver?.observe(scene));
  if (opening) sceneObserver.observe(opening);
  addEventListener('scroll', schedule, { passive: true, signal });
  addEventListener('resize', schedule, { passive: true, signal });
  schedule();
}

initializeMotion();
preference.addEventListener('change', initializeMotion);
