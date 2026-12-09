import aiprofile from "../assets/aiProfilePic.jpeg";
import bulb from "../assets/light_icon.svg";
import HireMeButton from "../components/Hire Me/HireMe";
import { LinkArrow } from "../components/Icons/icons";
import PageTransition from "../PageTransition";
import "./Home.css";

export default function Home() {
  return (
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

              <p class="home-tagline">
                <span>Software Engineering</span>
                <span class="home-tagline-dot" aria-hidden="true">·</span>
                <span>Full-Stack Development</span>
                <span class="home-tagline-dot" aria-hidden="true">·</span>
                <span>Quality Engineering</span>
              </p>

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

      {/* Hire Me Button */}
      <div class="hire-wrapper">
        <HireMeButton />
      </div>
    </div>
  );
}
