import { createSignal, onMount, onCleanup } from "solid-js";

const Achievements = () => {
  const [expCount, setExpCount] = createSignal(0);
  const [rankCount, setRankCount] = createSignal(0);
  const [meritCount, setMeritCount] = createSignal(0);

  let sectionRef: HTMLDivElement | undefined;
  let hasAnimated = false;

  const animateCounters = () => {
    const duration = 2000;
    const targets = { exp: 2, rank: 84, merit: 41 };
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setExpCount(
        Math.min(Math.round(targets.exp * easeProgress), targets.exp)
      );
      setRankCount(
        Math.min(Math.round(targets.rank * easeProgress), targets.rank)
      );
      setMeritCount(
        Math.min(Math.round(targets.merit * easeProgress), targets.merit)
      );

      if (currentStep >= steps) {
        clearInterval(interval);
        setExpCount(targets.exp);
        setRankCount(targets.rank);
        setMeritCount(targets.merit);
      }
    }, stepDuration);
  };

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            animateCounters();
          }
        });
      },
      { threshold: 0.5 }
    );

    if (sectionRef) {
      observer.observe(sectionRef);
    }

    onCleanup(() => observer.disconnect());
  });

  return (
    <div ref={sectionRef} class="row text-center g-4">
      <div class="col-md-4">
        <div class="p-4 border rounded h-100">
          <h3 class="fw-bold display-6 mb-1">{expCount()}+</h3>
          <p class="text-muted mb-0">Years of Experience</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 border rounded h-100">
          <h3 class="fw-bold display-6 mb-1">{rankCount()}</h3>
          <p class="text-muted mb-0">Ranked in TITLEE - 2021</p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 border rounded h-100">
          <h3 class="fw-bold display-6 mb-1">{meritCount()}</h3>
          <p class="text-muted mb-0">
            Merit Positioned in Diploma{" "}
            <span class="d-none d-md-inline">Engineering</span>
            <span class="d-inline d-md-none">Engg.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
