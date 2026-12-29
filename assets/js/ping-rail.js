import { RailScrollSpy } from './modules/navigation/components/RailScrollSpy.js?v=20261217-writer-rail';

const english = document.documentElement.lang === 'en';
const sections = english
  ? [
      ['app-android', 'Android', 'The Android application.', 'View Android'],
      ['architecture', 'Specifications', 'Local network measurement.', 'View specifications'],
      ['pc-suite', 'PC suite', 'Desktop tools for Windows.', 'View PC suite'],
      ['pc-updater', 'PC updater', 'Information about updates.', 'View updater'],
      ['compliance', 'Policies', 'Documentation and policies.', 'View policies']
    ]
  : [
      ['app-android', 'Android', 'La aplicación para Android.', 'Ver Android'],
      ['arquitectura', 'Especificaciones', 'Medición local de la red.', 'Ver especificaciones'],
      ['suite-pc', 'Suite PC', 'Herramientas de escritorio para Windows.', 'Ver suite PC'],
      ['actualizador-pc', 'Actualizador PC', 'Información sobre actualizaciones.', 'Ver actualizador'],
      ['auditoria', 'Políticas', 'Documentación y políticas.', 'Ver políticas']
    ];

const rail = document.createElement('aside');
rail.className = 'cmr-rail';
rail.setAttribute('aria-label', english ? 'Ping Booster navigation' : 'Navegación de Ping Booster');

const top = document.createElement('div');
top.className = 'rail-top';

const brand = document.createElement('a');
brand.className = 'rail-brand';
brand.href = new URL('../../index.html', import.meta.url).href;
brand.setAttribute('aria-label', english ? 'CMR home' : 'Inicio de CMR');
const plate = document.createElement('span');
plate.className = 'rail-brand-plate';
const image = document.createElement('img');
image.src = new URL('../images/optimized/cmr-mini-banner-264.webp', import.meta.url).href;
image.alt = 'Creative Maximum Reasoning';
plate.appendChild(image);
brand.appendChild(plate);
top.appendChild(brand);

const nav = document.createElement('nav');
nav.className = 'rail-nav';
nav.setAttribute('aria-label', english ? 'Sections' : 'Secciones');
sections.forEach(([id, title, detail, action], index) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'rail-item-wrapper';
  const link = document.createElement('a');
  link.className = index === 0 ? 'rail-item active' : 'rail-item';
  link.href = '#' + id;
  link.dataset.target = id;
  link.setAttribute('aria-expanded', String(index === 0));
  if (index === 0) link.setAttribute('aria-current', 'location');

  const content = document.createElement('span');
  content.className = 'rail-item-content';
  const heading = document.createElement('span');
  heading.className = 'rail-item-heading';
  const strong = document.createElement('strong');
  strong.textContent = title;
  heading.appendChild(strong);
  const description = document.createElement('span');
  description.className = 'rail-item-detail';
  description.textContent = detail;
  description.setAttribute('aria-hidden', String(index !== 0));
  const label = document.createElement('span');
  label.className = 'rail-item-action';
  label.textContent = action;
  content.append(heading, description, label);
  link.appendChild(content);
  const chevron = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  chevron.setAttribute('class', 'rail-item-chevron');
  chevron.setAttribute('viewBox', '0 0 20 20');
  chevron.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'm7 4 6 6-6 6');
  chevron.appendChild(path);
  link.appendChild(chevron);
  wrapper.appendChild(link);
  nav.appendChild(wrapper);
});
top.appendChild(nav);

const languages = document.createElement('nav');
languages.className = 'ping-rail-language';
languages.setAttribute('aria-label', english ? 'Language' : 'Idioma');
for (const [label, path] of [['ES', '../../apps/cmr-ping-booster/'], ['EN', '../../apps/cmr-ping-booster/en/']]) {
  const link = document.createElement('a');
  link.textContent = label;
  link.href = new URL(path, import.meta.url).href;
  languages.appendChild(link);
}
top.appendChild(languages);
rail.appendChild(top);
document.body.prepend(rail);
document.body.classList.add('ping-rail-ready');

const spy = new RailScrollSpy(rail);
spy.mount();
nav.addEventListener('click', (event) => {
  const link = event.target.closest('.rail-item');
  if (link?.dataset.target) spy.setActive(link.dataset.target);
});
