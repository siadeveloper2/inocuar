const portrait = document.querySelector<HTMLElement>('.industry-portrait');
const layers = [...document.querySelectorAll<HTMLImageElement>('[data-sector-layer]')];
const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-sector-photo]')];
const previewMotion = matchMedia('(prefers-reduced-motion: reduce)');
const decodedImages = new Map<string, Promise<string>>();

let activeLayer = 0;
let pendingLink: HTMLAnchorElement | null = null;
let processing = false;
let intentTimer: ReturnType<typeof setTimeout> | undefined;
let fade: Animation | undefined;

function loadImage(source: string) {
  const absoluteSource = new URL(source, location.href).href;
  const cached = decodedImages.get(absoluteSource);
  if (cached) {
    return cached;
  }

  const image = new Image();
  image.src = absoluteSource;
  const ready = image.decode().then(() => absoluteSource);
  decodedImages.set(absoluteSource, ready);
  return ready;
}

async function processPreview() {
  if (processing || layers.length !== 2 || !portrait) {
    return;
  }

  processing = true;
  try {
    while (pendingLink) {
      const link: HTMLAnchorElement = pendingLink;
      pendingLink = null;
      const source = link.dataset.sectorPhoto;
      if (!source) {
        continue;
      }

      let readySource: string;
      try {
        readySource = await loadImage(source);
      } catch {
        // A failed preview leaves the current image visible and the sector link usable.
        continue;
      }

      if (pendingLink || layers[activeLayer].src === readySource) {
        continue;
      }

      const outgoing = layers[activeLayer];
      const nextIndex = 1 - activeLayer;
      const incoming = layers[nextIndex];
      incoming.src = readySource;
      incoming.alt = `Imagen ilustrativa para ${link.textContent?.trim().toLowerCase()}`;
      incoming.style.zIndex = '2';
      outgoing.style.zIndex = '1';
      incoming.style.opacity = '0';

      if (!previewMotion.matches) {
        portrait.dataset.transitioning = 'true';
        fade = incoming.animate(
          [
            { opacity: 0, scale: 1.02 },
            { opacity: 1, scale: 1 },
          ],
          {
            duration: 1000,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            fill: 'forwards',
          },
        );
        await fade.finished.catch(() => {});
      }

      // The outgoing layer stays opaque throughout the fade: no dark flash between images.
      incoming.style.opacity = '1';
      outgoing.style.opacity = '0';
      fade?.cancel();
      fade = undefined;
      outgoing.removeAttribute('data-sector-image');
      outgoing.setAttribute('aria-hidden', 'true');
      incoming.dataset.sectorImage = '';
      incoming.removeAttribute('aria-hidden');
      activeLayer = nextIndex;
      delete portrait.dataset.transitioning;
    }
  } finally {
    processing = false;
  }
}

function requestPreview(link: HTMLAnchorElement) {
  pendingLink = link;
  void processPreview();
}

links.forEach((link) => {
  link.addEventListener('pointerenter', () => {
    if (!matchMedia('(hover: hover)').matches) {
      return;
    }
    clearTimeout(intentTimer);
    intentTimer = setTimeout(() => requestPreview(link), 160);
  });
  link.addEventListener('pointerleave', () => clearTimeout(intentTimer));
  link.addEventListener('focus', () => {
    clearTimeout(intentTimer);
    requestPreview(link);
  });
});

previewMotion.addEventListener('change', () => {
  if (previewMotion.matches) {
    fade?.finish();
  }
});

if (portrait && 'IntersectionObserver' in window) {
  const preload = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) {
        return;
      }
      links.forEach((link) => {
        if (link.dataset.sectorPhoto) {
          void loadImage(link.dataset.sectorPhoto).catch(() => {});
        }
      });
      preload.disconnect();
    },
    { rootMargin: '400px' },
  );
  preload.observe(portrait);
}

export {};
