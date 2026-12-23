import { trackConversion } from './site';

const form = document.querySelector<HTMLFormElement>('#quote-form');
if (form) {
  const steps = [...form.querySelectorAll<HTMLFieldSetElement>('[data-step]')];
  const progress = [...document.querySelectorAll<HTMLElement>('.quote-progress li')];
  const review = document.querySelector<HTMLElement>('.quote-review');
  let currentStep = 0;
  let message = '';

  const query = new URLSearchParams(location.search);
  const requestedService = query.get('servicio');
  const requestedSector = query.get('sector');
  const facilityBySector: Record<string, string> = {
    carnicos: 'Planta de alimentos',
    bebidas: 'Planta de alimentos',
    restaurantes: 'Cocina / restaurante',
    hoteleria: 'Hotel',
    transporte: 'Vehículo / flota',
    salud: 'Institución de salud',
  };
  const facility = form.querySelector<HTMLSelectElement>('[name="facility"]');
  if (facility && requestedSector && facilityBySector[requestedSector]) {
    facility.value = facilityBySector[requestedSector];
  }
  form.querySelectorAll<HTMLInputElement>('[data-slug]').forEach((checkbox) => {
    if (checkbox.dataset.slug === requestedService) checkbox.checked = true;
  });

  function showStep(index: number) {
    currentStep = index;
    steps.forEach((step, position) => {
      step.hidden = position !== index;
    });
    progress.forEach((item, position) => {
      if (position === index) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
      item.classList.toggle('is-done', position < index);
    });
    const legend = steps[index].querySelector('legend');
    if (legend) {
      legend.tabIndex = -1;
      legend.focus({ preventScroll: true });
    }
    if (matchMedia('(max-width: 800px)').matches) {
      document.querySelector('.quote-panel')?.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      });
    }
  }

  function validateStep() {
    if (currentStep === 0) {
      const selected = form!.querySelector('input[name="services"]:checked');
      const error = form!.querySelector<HTMLElement>('[data-service-error]');
      if (error) error.hidden = Boolean(selected);
      if (!selected) form!.querySelector<HTMLInputElement>('input[name="services"]')?.focus();
      return Boolean(selected);
    }
    const fields = steps[currentStep].querySelectorAll<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >('input, select, textarea');
    for (const field of fields) {
      if ('value' in field && field.required && field.type !== 'checkbox' && !field.value.trim()) {
        field.setCustomValidity('Complete este campo.');
      } else {
        field.setCustomValidity('');
      }
      if (!field.reportValidity()) return false;
    }
    return true;
  }

  form.addEventListener('input', (event) => {
    const field = event.target as HTMLInputElement;
    field.setCustomValidity?.('');
  });
  form.querySelectorAll('.next-step').forEach((button) => {
    button.addEventListener('click', () => {
      if (validateStep()) {
        trackConversion('quote_step', { step: currentStep + 1 });
        showStep(currentStep + 1);
      }
    });
  });
  form.querySelectorAll('.back-step').forEach((button) => {
    button.addEventListener('click', () => showStep(Math.max(0, currentStep - 1)));
  });
  form.addEventListener('keydown', (event) => {
    if (
      event.key === 'Enter' &&
      currentStep < 2 &&
      !(event.target instanceof HTMLTextAreaElement)
    ) {
      event.preventDefault();
      if (validateStep()) showStep(currentStep + 1);
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateStep()) return;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(name) || '').trim();
    const audit = value('audit');
    message = [
      'Hola INOCUAR, quisiera solicitar un diagnóstico.',
      '',
      `Servicios: ${data.getAll('services').join(', ')}`,
      `Ciudad: ${value('city')}`,
      `Instalación: ${value('facility')}`,
      `Frecuencia: ${value('frequency')}`,
      `Auditoría: ${audit || 'Sin fecha definida'}`,
      `Detalles: ${value('description') || 'Por conversar en el diagnóstico'}`,
      '',
      `Empresa: ${value('company')}`,
      `Contacto: ${value('name')}`,
      `Cargo: ${value('role') || 'No indicado'}`,
      `WhatsApp: ${value('phone')}`,
      `Correo: ${value('email')}`,
      '',
      'Autorizo el tratamiento de estos datos para atender esta solicitud, según la política de privacidad de INOCUAR.',
    ].join('\n');
    const summary = document.querySelector('.quote-summary');
    if (summary) summary.textContent = message;
    const whatsapp = document.querySelector<HTMLAnchorElement>('#send-whatsapp');
    const email = document.querySelector<HTMLAnchorElement>('#send-email');
    if (whatsapp)
      whatsapp.href = `https://wa.me/${form.dataset.phone}?text=${encodeURIComponent(message)}`;
    if (email)
      email.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent('Solicitud de diagnóstico INOCUAR')}&body=${encodeURIComponent(message)}`;
    form.hidden = true;
    if (review) {
      review.hidden = false;
      review.focus({ preventScroll: true });
    }
    progress.forEach((item) => {
      item.classList.add('is-done');
      item.removeAttribute('aria-current');
    });
    trackConversion('quote_prepared');
  });
  document.querySelector('#edit-request')?.addEventListener('click', () => {
    form.hidden = false;
    if (review) review.hidden = true;
    showStep(2);
  });
  document.querySelector('#copy-request')?.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(message);
      if (status) status.textContent = 'Solicitud copiada. Puede pegarla en su canal de contacto.';
    } catch {
      if (status)
        status.textContent =
          'No se pudo copiar automáticamente. Seleccione el texto de la solicitud para copiarlo.';
    }
  });
  document
    .querySelector('#send-whatsapp')
    ?.addEventListener('click', () =>
      trackConversion('quote_channel_opened', { channel: 'whatsapp' }),
    );
  document
    .querySelector('#send-email')
    ?.addEventListener('click', () =>
      trackConversion('quote_channel_opened', { channel: 'email' }),
    );
}
