/**
 * Creative Maximum Reasoning — Navegación según la sección visible.
 */
export class RailScrollSpy {
  constructor(railElement) {
    this.rail = railElement;
    this.sections = [];
    this.frameRequest = null;
    this.handleViewportChange = this.scheduleUpdate.bind(this);
  }

  mount() {
    this.sections = Array.from(this.rail?.querySelectorAll('.rail-item') || [])
      .map((item) => document.getElementById(item.dataset.target))
      .filter(Boolean);

    if (!this.sections.length) return;

    window.addEventListener('scroll', this.handleViewportChange, { passive: true });
    window.addEventListener('resize', this.handleViewportChange, { passive: true });
    window.addEventListener('load', this.handleViewportChange);
    window.addEventListener('hashchange', this.handleViewportChange);
    this.updateActiveSection();
    this.scheduleUpdate();
  }

  scheduleUpdate() {
    if (this.frameRequest !== null) return;
    this.frameRequest = window.requestAnimationFrame(() => {
      this.frameRequest = null;
      this.updateActiveSection();
    });
  }

  updateActiveSection() {
    if (!this.sections.length) return;

    const viewportHeight = window.innerHeight;
    const activationLine = Math.min(300, Math.max(100, viewportHeight * 0.38));
    const pageHeight = document.documentElement.scrollHeight;
    const atBottom = pageHeight > viewportHeight + 2
      && window.scrollY + viewportHeight >= pageHeight - 2;
    let activeSection = this.sections[0];

    for (const section of this.sections) {
      if (section.getBoundingClientRect().top <= activationLine) {
        activeSection = section;
      }
    }

    if (atBottom) activeSection = this.sections[this.sections.length - 1];
    this.setActive(activeSection.id);
  }

  setActive(targetId) {
    this.rail?.querySelectorAll('.rail-item').forEach((item) => {
      const active = item.dataset.target === targetId;
      item.classList.toggle('active', active);
      item.setAttribute('aria-expanded', String(active));
      item.closest('.rail-item-wrapper')?.setAttribute('data-expanded', String(active));
      item.querySelector('.rail-item-detail')?.setAttribute('aria-hidden', String(!active));
      if (active) {
        item.setAttribute('aria-current', 'location');
      } else {
        item.removeAttribute('aria-current');
      }
    });
  }

  destroy() {
    window.removeEventListener('scroll', this.handleViewportChange);
    window.removeEventListener('resize', this.handleViewportChange);
    window.removeEventListener('load', this.handleViewportChange);
    window.removeEventListener('hashchange', this.handleViewportChange);
    if (this.frameRequest !== null) window.cancelAnimationFrame(this.frameRequest);
    this.frameRequest = null;
    this.sections = [];
  }
}
