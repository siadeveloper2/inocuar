type DataWindow = Window & { dataLayer?: Record<string, unknown>[] };
const dataWindow = window as DataWindow;

function readPreference() {
  try {
    return localStorage.getItem('inocuar-consent');
  } catch {
    return null;
  }
}

function activateAnalytics() {
  const id = document.body.dataset.gtm;
  if (!id || document.querySelector('[data-analytics-loader]')) return;
  dataWindow.dataLayer = dataWindow.dataLayer || [];
  dataWindow.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.async = true;
  script.dataset.analyticsLoader = 'true';
  script.src = `https://www.googletagmanager.com/gtm.js?id=${id}`;
  document.head.append(script);
}

export function trackConversion(event: string, details: Record<string, unknown> = {}) {
  if (readPreference() !== 'granted') return;
  dataWindow.dataLayer = dataWindow.dataLayer || [];
  dataWindow.dataLayer.push({ event, ...details });
}

const menu = document.querySelector<HTMLButtonElement>('.menu-toggle');
const navigation = document.querySelector<HTMLElement>('#main-nav');
const navGroups = document.querySelectorAll<HTMLElement>('.nav-group');
const desktopNavigation = matchMedia('(min-width: 801px)');

function setSubmenu(group: HTMLElement, open: boolean) {
  group.classList.toggle('submenu-open', open);
  group.querySelector('button')?.setAttribute('aria-expanded', String(open));
  const panel = group.querySelector<HTMLElement>('.nav-submenu');
  if (panel) panel.inert = !open;
}

navGroups.forEach((group) => {
  setSubmenu(group, false);
  group.addEventListener('mouseenter', () => {
    if (!desktopNavigation.matches) return;
    navGroups.forEach((item) => setSubmenu(item, item === group));
  });
  group.addEventListener('mouseleave', () => {
    if (desktopNavigation.matches && !group.contains(document.activeElement)) {
      setSubmenu(group, false);
    }
  });
  group.addEventListener('focusout', (event) => {
    if (!group.contains(event.relatedTarget as Node)) setSubmenu(group, false);
  });
  group.querySelector('button')?.addEventListener('click', () => {
    const open = !group.classList.contains('submenu-open');
    navGroups.forEach((item) => setSubmenu(item, item === group && open));
  });
});

function syncNavigation() {
  closeMenu();
  if (navigation) navigation.inert = !desktopNavigation.matches;
}

function closeMenu() {
  menu?.setAttribute('aria-expanded', 'false');
  menu?.setAttribute('aria-label', 'Abrir menú');
  navigation?.classList.remove('is-open');
  if (navigation) navigation.inert = !desktopNavigation.matches;
  navGroups.forEach((group) => setSubmenu(group, false));
}
menu?.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(isOpen));
  menu.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  navigation?.classList.toggle('is-open', isOpen);
  if (navigation) navigation.inert = !isOpen;
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const group = (document.activeElement as HTMLElement)?.closest<HTMLElement>('.nav-group');
    if (group?.classList.contains('submenu-open')) {
      setSubmenu(group, false);
      group.querySelector<HTMLButtonElement>('button')?.focus();
    } else {
      closeMenu();
      menu?.focus();
    }
  }
});
document.addEventListener('click', (event) => {
  const target = event.target as HTMLElement;
  if (!target.closest('.site-header')) closeMenu();
  const link = target.closest<HTMLElement>('[data-conversion]');
  if (link) trackConversion('contact_click', { channel: link.dataset.conversion });
});

desktopNavigation.addEventListener('change', syncNavigation);
syncNavigation();
navigation?.addEventListener('click', (event) => {
  if ((event.target as HTMLElement).closest('a')) closeMenu();
});

const banner = document.querySelector<HTMLElement>('.cookie-banner');
if (banner && !readPreference()) banner.hidden = false;
if (readPreference() === 'granted') activateAnalytics();
document.querySelectorAll<HTMLButtonElement>('[data-consent]').forEach((button) => {
  button.addEventListener('click', () => {
    const preference = button.dataset.consent || 'denied';
    try {
      localStorage.setItem('inocuar-consent', preference);
    } catch {
      // The site remains usable when browser storage is blocked.
    }
    if (banner) banner.hidden = true;
    if (preference === 'granted') activateAnalytics();
    else if (document.querySelector('[data-analytics-loader]')) location.reload();
  });
});
document.querySelector('.cookie-settings')?.addEventListener('click', () => {
  if (banner) {
    banner.hidden = false;
    banner.querySelector<HTMLButtonElement>('button')?.focus();
  }
});

const filterButtons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    document.querySelectorAll<HTMLElement>('[data-sectors]').forEach((card) => {
      const visible = filter === 'all' || card.dataset.sectors?.split(' ').includes(filter || '');
      card.hidden = !visible;
      if (visible) count += 1;
    });
    const countLabel = document.querySelector('[data-filter-count]');
    if (countLabel) {
      countLabel.textContent =
        count === 1 ? '1 servicio disponible' : `${count} servicios disponibles`;
    }
  });
});

const motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
const gallery = document.querySelector<HTMLElement>('.services-gallery');
const galleryButtons = document.querySelectorAll<HTMLButtonElement>('[data-gallery-direction]');
if (gallery) {
  const updateControls = () => {
    galleryButtons.forEach((button) => {
      button.disabled =
        button.dataset.galleryDirection === '-1'
          ? gallery.scrollLeft < 5
          : gallery.scrollLeft + gallery.clientWidth >= gallery.scrollWidth - 5;
    });
  };
  galleryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const cardWidth = gallery.querySelector('a')?.getBoundingClientRect().width || 300;
      gallery.scrollBy({
        left: Number(button.dataset.galleryDirection) * (cardWidth + 23),
        behavior: motionQuery.matches ? 'instant' : 'smooth',
      });
    });
  });
  gallery.addEventListener('scroll', updateControls, { passive: true });
  addEventListener('resize', updateControls);
  updateControls();
}

const floatingContact = document.querySelector<HTMLElement>('.floating-contact');
if (floatingContact) {
  function showChatMessage() {
    if (document.hidden) return;
    floatingContact?.classList.add('message-visible');
    window.setTimeout(() => {
      floatingContact?.classList.remove('message-visible');
    }, 4000);
  }

  window.setTimeout(showChatMessage, 5000);
  window.setInterval(showChatMessage, 25000);
}
