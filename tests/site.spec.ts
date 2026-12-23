import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('all proposed pages load with images and no horizontal overflow', async ({ page }) => {
  const paths = [
    '/',
    '/nosotros/',
    '/servicios/',
    '/sectores/',
    '/respaldo/',
    '/contacto/',
    '/legal/',
    '/cotizar/',
    '/servicios/cocinas/',
    '/servicios/plantas/',
    '/servicios/cuartos-frios/',
    '/servicios/vehiculos/',
    '/servicios/drenajes/',
    '/servicios/tanques/',
    '/servicios/extraccion/',
    '/servicios/control-atp/',
  ];
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(
        page.locator('.breadcrumb, .page-path, nav[aria-label="Migas de pan"]'),
      ).toHaveCount(0);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `Sin desbordamiento en ${path} a ${width}px`,
      ).toBe(true);
      const broken = await page.locator('img').evaluateAll(async (elements) => {
        const images = elements as HTMLImageElement[];
        images.forEach((image) => {
          image.loading = 'eager';
        });
        await Promise.all(images.map((image) => image.decode().catch(() => {})));
        return images.filter((image) => image.naturalWidth === 0).map((image) => image.src);
      });
      expect(broken).toEqual([]);
    }
  }
});

test('sector filters show only relevant services', async ({ page }) => {
  await page.goto('/servicios/');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  await page.getByRole('button', { name: 'Transporte de alimentos', exact: true }).click();
  await expect(page.locator('.service-card:visible')).toHaveCount(1);
  await expect(page.locator('.service-card:visible')).toContainText('Vehículos de alimentos');
  await expect(page.locator('[data-filter-count]')).toHaveText('1 servicio disponible');
  await page.getByRole('button', { name: 'Todos los servicios', exact: true }).click();
  await expect(page.locator('.service-card:visible')).toHaveCount(8);
});

test('home gallery exposes all eight services with working controls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  await expect(page.locator('.services-gallery .service-card')).toHaveCount(8);
  await page.getByRole('button', { name: 'Ver más servicios', exact: true }).click();
  await expect
    .poll(() => page.locator('.services-gallery').evaluate((element) => element.scrollLeft))
    .toBeGreaterThan(0);
  await expect(
    page.getByRole('button', { name: 'Ver servicios anteriores', exact: true }),
  ).toBeEnabled();
});

test('quote validates, preserves values, and prepares both contact channels', async ({ page }) => {
  await page.goto('/cotizar/');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await expect(page.locator('[data-service-error]')).toBeVisible();
  await page.getByLabel('Cuartos fríos', { exact: true }).check();
  await page.getByLabel('Verificación con ATP', { exact: true }).check();
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await page.getByLabel('Ciudad', { exact: true }).selectOption('Medellín');
  await page.getByLabel('Tipo de instalación', { exact: true }).selectOption('Planta de alimentos');
  await page.getByLabel('Frecuencia deseada', { exact: true }).selectOption('Mensual');
  await page.locator('textarea[name="description"]').fill('Área 200 m². Operación nocturna.');
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await page.getByLabel('Nombre de la empresa', { exact: true }).fill('Empresa de prueba');
  await page.getByLabel('Su nombre', { exact: true }).fill('Ana Calidad');
  await page.getByLabel('WhatsApp', { exact: true }).fill('3022583044');
  await page.getByLabel('Correo electrónico', { exact: true }).fill('ana@example.com');
  await page.getByRole('button', { name: 'Volver', exact: true }).click();
  await expect(page.locator('textarea[name="description"]')).toHaveValue(
    'Área 200 m². Operación nocturna.',
  );
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await expect(page.locator('[name="company"]')).toHaveValue('Empresa de prueba');
  await page.getByRole('button', { name: 'Revisar solicitud', exact: true }).click();
  await expect(page.locator('.quote-review')).toBeHidden();
  await page.locator('[name="authorization"]').check();
  await page.getByRole('button', { name: 'Revisar solicitud', exact: true }).click();
  await expect(page.locator('.quote-review')).toBeVisible();
  await expect(page.locator('.quote-summary')).toContainText('Cuartos fríos, Verificación con ATP');
  const whatsapp = await page.locator('#send-whatsapp').getAttribute('href');
  expect(whatsapp).toContain('https://wa.me/573001516187?text=');
  expect(decodeURIComponent(whatsapp || '')).toContain('Empresa de prueba');
  expect(await page.locator('#send-email').getAttribute('href')).toContain(
    'mailto:emmanuellop3z93@gmail.com',
  );
  await page.getByRole('button', { name: 'Editar datos' }).click();
  await expect(page.locator('[name="name"]')).toHaveValue('Ana Calidad');
});

test('service quote is preselected and mobile menu responds to keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/cotizar/?servicio=cuartos-frios');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  await expect(page.getByLabel('Cuartos fríos', { exact: true })).toBeChecked();
  await page.getByRole('button', { name: 'Abrir menú', exact: true }).click();
  await expect(page.locator('#main-nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#main-nav')).toBeHidden();
});

test('essential consent does not load analytics or leak quote data', async ({ page }) => {
  await page.goto('/cotizar/');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  await expect(page.locator('.cookie-banner')).toBeHidden();
  expect(await page.evaluate(() => localStorage.getItem('inocuar-consent'))).toBe('denied');
  expect(await page.locator('[data-analytics-loader]').count()).toBe(0);
  await page.reload();
  await expect(page.locator('.cookie-banner')).toBeHidden();
});

test('key pages pass automated accessibility checks', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of [
    '/',
    '/servicios/',
    '/cotizar/',
    '/contacto/',
    '/nosotros/',
    '/sectores/',
    '/respaldo/',
    '/servicios/cuartos-frios/',
    '/legal/',
  ]) {
    await page.goto(path);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze();
    expect(
      results.violations.map((item) => ({
        id: item.id,
        nodes: item.nodes.map((node) => node.target),
      })),
    ).toEqual([]);
  }
});

test('service pages have no breadcrumbs and catalog photography is distinct', async ({ page }) => {
  await page.goto('/servicios/cuartos-frios/');
  await expect(page.getByRole('navigation', { name: 'Migas de pan' })).toHaveCount(0);
  await expect(page.locator('.interior-opening .photo-window img')).toHaveAttribute(
    'src',
    '/images/cold-service.webp',
  );
  await page.locator('#main-nav').getByRole('link', { name: 'Servicios', exact: true }).click();
  await expect(page).toHaveURL(/\/servicios\/$/);
  const images = await page
    .locator('.service-catalog .service-card img')
    .evaluateAll((elements) => elements.map((element) => element.getAttribute('src')));
  expect(new Set(images).size).toBe(8);
});

test('interior titles and photography use the shared scroll behavior', async ({ page }) => {
  for (const path of ['/nosotros/', '/respaldo/', '/servicios/cuartos-frios/']) {
    await page.goto(path);
    await expect(page.locator('.interior-opening h1')).toHaveClass(/is-visible/);
    const photo = page.locator('.interior-opening .photo-window');
    await expect(photo).toHaveClass(/is-visible/);
    await expect
      .poll(() => photo.evaluate((element) => element.style.getPropertyValue('--media-scale')))
      .toBe('1.08');
  }
});

test('a sector inquiry carries the installation type into the quote', async ({ page }) => {
  await page.goto('/cotizar/?sector=hoteleria');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  await page.getByLabel('Necesito asesoría para elegir', { exact: true }).check();
  await page.getByRole('button', { name: 'Continuar', exact: true }).click();
  await expect(page.getByLabel('Tipo de instalación', { exact: true })).toHaveValue('Hotel');
});

test('scroll reveals content and advances the photographic scene', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  await expect(page.locator('html')).toHaveClass(/motion-enabled/);
  const heading = page.locator('.specialty-heading h2');
  await heading.scrollIntoViewIfNeeded();
  await expect(heading).toHaveClass(/is-visible/);

  const scene = page.locator('.critical-scene');
  const top = await scene.evaluate((element) => element.getBoundingClientRect().top + scrollY);
  await page.evaluate(
    (position) => scrollTo({ top: position - innerHeight * 0.65, behavior: 'instant' }),
    top,
  );
  await expect
    .poll(() => scene.evaluate((element) => element.style.getPropertyValue('--photo-inset')))
    .not.toBe('');
  const initial = await scene.evaluate((element) =>
    parseFloat(element.style.getPropertyValue('--photo-inset')),
  );
  await page.evaluate(
    (position) => scrollTo({ top: position + innerHeight * 0.45, behavior: 'instant' }),
    top,
  );
  await expect
    .poll(() =>
      scene.evaluate((element) => parseFloat(element.style.getPropertyValue('--photo-inset'))),
    )
    .toBeLessThan(initial);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('html')).not.toHaveClass(/motion-enabled/);
  await expect(scene).not.toHaveAttribute('style');
});

test('sector preview follows keyboard focus', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-sector-photo]').nth(1).focus();
  await expect(page.locator('[data-sector-image]')).toHaveAttribute('src', /beverages-960.webp$/);
});

test('section content and catalog filters share the same horizontal guides', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [390, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/');
    const homeSelectors = [
      '.opening-copy h1',
      '.specialty-heading h2',
      '.industry-scene > h2',
      '.delivery-copy h2',
      '.closing-cta h2',
      '.site-header .brand',
      '.footer-intro .brand',
    ];
    const homePositions = await Promise.all(
      homeSelectors.map((selector) =>
        page
          .locator(selector)
          .first()
          .evaluate((element) => element.getBoundingClientRect().left),
      ),
    );
    for (const position of homePositions) {
      expect(
        Math.abs(position - homePositions[0]),
        `Guía del inicio a ${width}px`,
      ).toBeLessThanOrEqual(1);
    }
    await page.goto('/servicios/');
    const catalogSelectors = [
      '.interior-opening h1',
      '.filter-bar button:first-child',
      '.filter-count',
      '.catalog-grid',
    ];
    const catalogPositions = await Promise.all(
      catalogSelectors.map((selector) =>
        page.locator(selector).evaluate((element) => element.getBoundingClientRect().left),
      ),
    );
    for (const position of catalogPositions) {
      expect(
        Math.abs(position - catalogPositions[0]),
        `Guía del catálogo a ${width}px`,
      ).toBeLessThanOrEqual(1);
    }
    await page.goto('/servicios/cuartos-frios/');
    const serviceSelectors = [
      '.interior-opening h1',
      '.service-scope .section-lead',
      '.service-preparation .section-lead',
      '.related-editorial .specialty-heading',
    ];
    const servicePositions = await Promise.all(
      serviceSelectors.map((selector) =>
        page.locator(selector).evaluate((element) => element.getBoundingClientRect().left),
      ),
    );
    for (const position of servicePositions) {
      expect(
        Math.abs(position - servicePositions[0]),
        `Guía de la ficha a ${width}px`,
      ).toBeLessThanOrEqual(1);
    }
  }
});

test('sector photography crossfades without replacing the visible image abruptly', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Solo necesarias', exact: true }).click();
  const portrait = page.locator('.industry-portrait');
  await page.locator('[data-sector-photo]').nth(1).hover();
  await expect(portrait).toHaveAttribute('data-transitioning', 'true');
  await expect(page.locator('[data-sector-image]')).toHaveAttribute('src', /production-960.webp$/);
  const incoming = page.locator('[data-sector-layer]:not([data-sector-image])');
  await expect(incoming).toHaveAttribute('src', /beverages-960.webp$/);
  await expect
    .poll(() =>
      incoming.evaluate((element) => {
        const opacity = Number(getComputedStyle(element).opacity);
        return opacity > 0.03 && opacity < 0.97;
      }),
    )
    .toBe(true);
  await page.locator('[data-sector-photo]').nth(5).hover();
  await expect(page.locator('[data-sector-image]')).toHaveAttribute('src', /healthcare-960.webp$/);
  await expect(portrait).not.toHaveAttribute('data-transitioning');
});

test('dark surfaces are applied to pages, forms and privacy controls', async ({ page }) => {
  for (const path of ['/', '/servicios/', '/cotizar/', '/legal/']) {
    await page.goto(path);
    const background = await page
      .locator('body')
      .evaluate((element) => getComputedStyle(element).backgroundColor);
    const channels = background.match(/\d+/g)?.slice(0, 3).map(Number) || [];
    expect(channels).toHaveLength(3);
    expect(channels.reduce((sum, channel) => sum + channel, 0)).toBeLessThan(150);
    await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
  }
});

test('navigation exposes real subdivisions on hover and on mobile tap', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const group = page
    .locator('.nav-group')
    .filter({ has: page.locator('.nav-heading > a[href="/servicios/"]') });
  await group.hover();
  await expect(group.locator('.nav-submenu')).toBeVisible();
  await expect(group.locator('.nav-submenu a')).toHaveCount(8);
  await page.keyboard.press('Tab');
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Abrir menú', exact: true }).click();
  await group.getByRole('button').click();
  await expect(group.locator('.nav-submenu')).toBeVisible();
  await group.getByRole('link', { name: 'Cuartos fríos', exact: true }).click();
  await expect(page).toHaveURL(/servicios\/cuartos-frios/);
  await expect(page.locator('.floating-contact svg')).toHaveAttribute('fill', 'currentColor');
  const footer = await page
    .locator('.footer-top')
    .evaluate((element) => getComputedStyle(element).gridTemplateColumns);
  expect(footer.split(' ')).toHaveLength(1);
});
