import { RailScrollSpy } from '../assets/js/modules/navigation/components/RailScrollSpy.js?v=20261217-writer-rail';

const rail = document.querySelector('.cmr-rail');
if (rail) {
  const scrollSpy = new RailScrollSpy(rail);
  scrollSpy.mount();
  rail.querySelector('.rail-nav')?.addEventListener('click', (event) => {
    const link = event.target.closest('.rail-item');
    if (link?.dataset.target) {
      scrollSpy.setActive(link.dataset.target);
    }
  });
}
