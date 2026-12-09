import { onMount, onCleanup } from "solid-js";
import "./Experience.css";
import { CgWorkAlt } from "solid-icons/cg";
import { OcOrganization2 } from "solid-icons/oc";
import { ImLocation } from "solid-icons/im";
import { VsCalendar } from "solid-icons/vs";

const Experience = () => {
  let timelineRef: HTMLDivElement | undefined;
  let progressRef: HTMLDivElement | undefined;
  let lastDotRef: HTMLDivElement | undefined;

  const handleScroll = () => {
    if (!timelineRef || !progressRef || !lastDotRef) return;

    const timelineRect = timelineRef.getBoundingClientRect();
    const lastDotRect = lastDotRef.getBoundingClientRect();

    // Distance from timeline top to center of last dot
    const maxHeight =
      lastDotRect.top - timelineRect.top + lastDotRect.height / 2;

    // Set BOTH base line & progress limit
    timelineRef.style.setProperty("--timeline-line-height", `${maxHeight}px`);

    const visible = Math.min(
      Math.max(window.innerHeight - timelineRect.top, 0),
      maxHeight,
    );

    progressRef.style.height = `${visible}px`;
  };

  onMount(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll();
  });

  onCleanup(() => {
    window.removeEventListener("scroll", handleScroll);
  });

  return (
    <section class="container my-5 experience-section ">
      <h2 class="display-4 fw-bold mb-5 text-center">Experience</h2>

      <div class="row justify-content-start justify-content-md-center mobile">
        {/* <div class="col-md-8">
         */}
        <div class="col-12 col-md-8 mx-md-auto">
          <div class="timeline" ref={timelineRef}>
            <div class="timeline-progress" ref={progressRef}></div>

            <div class="timeline-item">
              <div class="timeline-dot" ref={lastDotRef}></div>
              <div class="timeline-content mob-timeline-content mob-timeline-items">
                <h4 class="fw-bold mb-2 mob-Org-Title">
                  <OcOrganization2 class="me-2" />
                  Indian Institute of Technology Kharagpur
                </h4>
                <p class="text-muted mb-2 d-flex align-items-center flex-wrap gap-2 mob-job-title">
                  <span class="d-inline-flex align-items-center">
                    <CgWorkAlt class="me-1" />
                    Software Engineer
                  </span>
                  <span
                    class="text-muted mob-dot"
                    style={{ "font-size": "0.75rem" }}
                  >
                    •
                  </span>
                  <span class="d-inline-flex align-items-center">
                    <VsCalendar class="me-1" />
                    Oct. 2026 – Present
                  </span>
                </p>
                <p class="text-muted mb-0 d-inline-flex align-items-center mob-location">
                  <ImLocation class="me-1" />
                  Kharagpur, West Bengal
                </p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot" ref={lastDotRef}></div>
              <div class="timeline-content mob-timeline-content mob-timeline-items">
                <h4 class="fw-bold mb-2 mob-Org-Title">
                  <OcOrganization2 class="me-2" />
                  TATA Consultancy Services Ltd.
                </h4>
                <p class="text-muted mb-2 d-flex align-items-center flex-wrap gap-2 mob-job-title">
                  <span class="d-inline-flex align-items-center">
                    <CgWorkAlt class="me-1" />
                    Assistant System Engineer
                  </span>
                  <span
                    class="text-muted mob-dot"
                    style={{ "font-size": "0.75rem" }}
                  >
                    •
                  </span>
                  <span class="d-inline-flex align-items-center">
                    <VsCalendar class="me-1" />
                    Oct. 2024 – Oct. 2026
                  </span>
                </p>
                <p class="text-muted mb-0 d-inline-flex align-items-center mob-location">
                  <ImLocation class="me-1" />
                  Kolkata, West Bengal
                </p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-dot" ref={lastDotRef}></div>
              <div class="timeline-content mob-timeline-content mob-timeline-items">
                <h4 class="fw-bold mb-2 mob-Org-Title">
                  <OcOrganization2 class="me-2" />
                  SIBIN Learning Cart Pvt. Ltd.
                </h4>
                <p class="text-muted mb-2 d-flex align-items-center flex-wrap gap-2 mob-job-title">
                  <span class="d-inline-flex align-items-center">
                    <CgWorkAlt class="me-1" />
                    Vocational Teacher
                  </span>
                  <span
                    class="text-muted mob-dot"
                    style={{ "font-size": "0.75rem" }}
                  >
                    •
                  </span>
                  <span class="d-inline-flex align-items-center">
                    <VsCalendar class="me-1" />
                    June 2024 – Sep. 2024
                  </span>
                </p>
                <p class="text-muted mb-0 d-inline-flex align-items-center mob-location">
                  <ImLocation class="me-1" />
                  Kailashahar, Tripura
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
