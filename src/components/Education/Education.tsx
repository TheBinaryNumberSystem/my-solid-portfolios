import { onMount, onCleanup } from "solid-js";
import "./Education.css";
import { CgOrganisation, CgWorkAlt } from "solid-icons/cg";
import { OcOrganization2, OcOrganization3 } from "solid-icons/oc";
import { ImLocation } from "solid-icons/im";
import { VsCalendar } from "solid-icons/vs";
import { BiSolidInstitution } from "solid-icons/bi";
import { RiOthersGraduationCapLine } from "solid-icons/ri";

const Education = () => {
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
      <h2 class="display-4 fw-bold mb-5 text-center">Education</h2>

      <div class="row justify-content-center mob-edu">
        <div class="col-md-8">
          <div class="timeline" ref={timelineRef}>
            <div class="timeline-progress" ref={progressRef}></div>

            <div class="timeline-item mob-timeline-item">
              <div class="timeline-dot" ref={lastDotRef}></div>
              <div class="timeline-content mob-edu-institute">
                <h4 class="fw-bold mb-2 mob-edu-title">
                  <BiSolidInstitution class="me-2" />
                  Tripura Institute of Technology
                </h4>
                <p class="text-muted mb-2 d-flex flex-column gap-1 mob-edu-course">
                  <span class="d-inline-flex align-items-center">
                    <RiOthersGraduationCapLine class="me-1" />
                    B.Tech in Computer Science & Engineering
                  </span>

                  <span class="d-inline-flex align-items-center">
                    <VsCalendar class="me-1" />
                    Sep. 2021 – June 2024
                  </span>

                  <span class="d-inline-flex align-items-center">
                    <ImLocation class="me-1" />
                    Agartala, Tripura
                  </span>
                </p>
              </div>
            </div>
            <div class="timeline-item mob-timeline-item">
              <div class="timeline-dot" ref={lastDotRef}></div>
              <div class="timeline-content mob-edu-institute">
                <h4 class="fw-bold mb-2 mob-edu-title">
                  <BiSolidInstitution class="me-2" />
                  North Tripura District Polytechnic
                </h4>
                <p class="text-muted mb-2 d-flex flex-column gap-1 mob-edu-course">
                  {/* <span class="d-inline-flex align-items-center mob-edu-course">
                    <RiOthersGraduationCapLine class="me-1" />
                    Diploma in Electronics & Telecommunication Engineering
                  </span> */}
                  <span class="d-inline-flex align-items-center">
                    <RiOthersGraduationCapLine class="me-1" />
                    <span class="full-text">
                      Diploma in Electronics & Telecommunication Engineering
                    </span>
                    <span class="short-text">
                      Diploma in Electronics & Telecommunication Engg.
                    </span>
                  </span>

                  <span class="d-inline-flex align-items-center">
                    <VsCalendar class="me-1" />
                    Aug. 2017 – Sep. 2020
                  </span>

                  <span class="d-inline-flex align-items-center">
                    <ImLocation class="me-1" />
                    Dharmanagar, Tripura
                  </span>
                </p>
              </div>
            </div>
            <div class="timeline-item mob-timeline-item">
              <div class="timeline-dot" ref={lastDotRef}></div>
              <div class="timeline-content mob-edu-institute">
                <h4 class="fw-bold mb-2 mob-edu-title">
                  <BiSolidInstitution class="me-2" />
                  Kadamtala H.S. (+2 Stage) School
                </h4>
                <p class="text-muted mb-2 d-flex flex-column gap-1 mob-edu-course">
                  <span class="d-inline-flex align-items-center">
                    <RiOthersGraduationCapLine class="me-1" />
                    Class-X
                  </span>

                  <span class="d-inline-flex align-items-center">
                    <VsCalendar class="me-1" />
                    Jan. 2016 – Mar. 2017
                  </span>

                  <span class="d-inline-flex align-items-center">
                    <ImLocation class="me-1" />
                    Kadamtala, Tripura
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
