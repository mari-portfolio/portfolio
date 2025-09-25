// Splash Screen Fade Out
window.addEventListener('load', () => {
  const splash = document.getElementById('splash');
  // Hide splash screen after 2 seconds
  setTimeout(() => {
    splash.classList.add('hidden');
  }, 2000);
});

// Animate Headings on Scroll using Intersection Observer
(() => {
  const headings = document.querySelectorAll('h2');
  if (!('IntersectionObserver' in window) || headings.length === 0) {
    // Fallback for older browsers: show all headings
    headings.forEach(h => h.classList.add('is-inview'));
    return;
  }

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // Trigger animation when 10% from the bottom of the viewport
    threshold: 0.1 // Trigger when 10% of the element is visible
  };

  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-inview');
        // Stop observing once the animation has been triggered
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  headings.forEach(h => io.observe(h));
})();