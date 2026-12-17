import { Show } from "solid-js";
import aiprofile from "../assets/aiProfilePic.jpeg";
import bulb from "../assets/light_icon.svg";
import { LinkArrow } from "../components/Icons/icons";
import HomeSkeleton from "../components/Skeleton/HomeSkeleton";
import { usePageSkeleton } from "../hooks/usePageSkeleton";
import PageTransition from "../PageTransition";
import "./Home.css";

export default function Home() {
  const showSkeleton = usePageSkeleton([aiprofile, bulb]);

  return (
    <Show when={!showSkeleton()} fallback={<HomeSkeleton />}>
      <div class="container-fluid home-wrapper mobile-min-vh-auto d-flex align-items-start align-items-lg-center px-0 pt-4 pt-lg-0 position-relative">
      <div class="home-layout">
        <PageTransition>
          <div class="home-row">
            {/* Image Section */}
            <div class="home-img-col">
              <img
                src={aiprofile}
                alt="Abhishek Goswami"
                class="w-100 h-auto d-none d-lg-block"
                loading="eager"
              />
              <img
                src={aiprofile}
                alt="Abhishek Goswami"
                class="w-100 h-auto d-lg-none"
                loading="lazy"
              />
            </div>

            {/* Text Section */}
            <div class="home-text-col text-lg-start text-center">
              <h1 class="home-title mb-0">
                Building Ideas Into Reliable Software.
              </h1>

              <div class="home-tagline" role="list" aria-label="Core disciplines">
                <span class="home-role-pill" role="listitem">
                  <span class="home-role-dot" aria-hidden="true"></span>
                  Software Engineering
                </span>
                <span class="home-role-pill" role="listitem">
                  <span class="home-role-dot" aria-hidden="true"></span>
                  Quality Engineering
                </span>
                <div class="home-role-break" aria-hidden="true"></div>
                <span class="home-role-pill" role="listitem">
                  <span class="home-role-dot" aria-hidden="true"></span>
                  Full-Stack Development
                </span>
              </div>

              {/* Resume Button */}
              <div class="d-flex justify-content-lg-start justify-content-center">
                <a
                  href="https://drive.google.com/drive/folders/1gENxFpFKjLsxUEw0GezFgwEsqHDLBy1P?usp=sharing"
                  target="_blank"
                  class="btn visit-btn home-resume-btn fw-semibold d-flex align-items-center justify-content-center"
                >
                  résumé <LinkArrow class="ms-1" />
                </a>
              </div>
            </div>

            {/* Light Bulb */}
            <div class="home-bulb d-none d-md-block">
              <img src={bulb} alt="bulb" style="width: 6rem; height: auto;" />
            </div>
          </div>
        </PageTransition>
      </div>
    </div>
    </Show>
  );
}
