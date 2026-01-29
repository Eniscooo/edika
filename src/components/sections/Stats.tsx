import { useEffect, useRef } from "react";

export const Stats = () => {
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add fade-up visible class
    const statsGrid = statsRef.current;
    if (statsGrid) {
      statsGrid.classList.add('visible');
    }

    const statValues = statsRef.current?.querySelectorAll('.stat-value');
    if (!statValues || statValues.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    statValues.forEach(stat => {
      observer.observe(stat);
    });

    return () => {
      statValues.forEach(stat => {
        observer.unobserve(stat);
      });
    };
  }, []);

  function animateCounter(element: HTMLElement) {
    const target = parseFloat(element.dataset.target || '0');
    const suffix = element.dataset.suffix || '';
    const prefix = element.dataset.prefix || '';
    const isDecimal = element.dataset.decimal === 'true';
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime: number) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = target * easeOut;

      const displayValue = isDecimal ? current.toFixed(1) : Math.round(current).toString();
      element.textContent = prefix + displayValue + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  }

  return (
    <div className="container">
      {/* Stats */}
      <div className="stats-grid fade-up" ref={statsRef}>
          <div className="stat-card">
            <div className="stat-value" data-target="3" data-suffix="k+">0k+</div>
            <p className="stat-label">Customers</p>
          </div>
          <div className="stat-card">
            <div className="stat-value" data-target="500" data-suffix="M+" data-prefix="₦">₦0M+</div>
            <p className="stat-label">School fees paid</p>
          </div>
          <div className="stat-card">
            <div className="stat-value" data-target="500" data-suffix="+">0+</div>
            <p className="stat-label">Partner Schools</p>
          </div>
          <div className="stat-card">
            <div className="stat-value" data-target="4.9" data-suffix="/5" data-decimal="true">0/5</div>
            <p className="stat-label">Parents/School Rating</p>
          </div>
        </div>
    </div>
  );
};

