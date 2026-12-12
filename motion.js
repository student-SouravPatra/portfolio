// Move only the project objects. The portrait and all backgrounds stay still.
(() => {
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const scenes = document.querySelectorAll('.art');
  let observer;

  function reset(scene) {
    scene.style.removeProperty('--pitch');
    scene.style.removeProperty('--yaw');
  }

  for (const scene of scenes) {
    scene.addEventListener('pointermove', event => {
      if (!motion.matches || !pointer.matches || event.pointerType === 'touch') return;
      const bounds = scene.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      scene.style.setProperty('--pitch', (-14 * y).toFixed(2) + 'deg');
      scene.style.setProperty('--yaw', (20 * x).toFixed(2) + 'deg');
    });
    for (const name of ['pointerleave', 'pointercancel', 'click']) {
      scene.addEventListener(name, () => reset(scene));
    }
  }

  // Content starts visible, even without JS or IntersectionObserver.
  function setup() {
    observer?.disconnect();
    for (const scene of scenes) reset(scene);
    if (!motion.matches || !('IntersectionObserver' in window)) return;
    observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.classList.add('entered');
        observer.unobserve(target);
      }
    }, { threshold: .18 });
    document.querySelectorAll('.art, .history, .skillgrid, #awards, footer .wrap')
      .forEach(item => observer.observe(item));
  }
  motion.addEventListener('change', setup);
  setup();
})();
