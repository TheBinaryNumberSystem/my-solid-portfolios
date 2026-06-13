import aiprofile from "../assets/aiProfilePic.jpeg";
import bulb from "../assets/light_icon.svg";
import HireMeButton from "../components/Hire Me/HireMe";
import { LinkArrow } from "../components/Icons/icons";
import PageTransition from "../PageTransition";
import "./Home.css";

export default function Home() {
  return (
    <div class="container-fluid min-vh-100 mobile-min-vh-auto d-flex align-items-start align-items-lg-center pt-4 pt-lg-0 position-relative">
      {/* // <div class="container-fluid min-vh-100 d-flex align-items-start position-relative mt-4"> */}
      <div class="container">
        <PageTransition>
          <div class="row align-items-center custom-gap">
            {/* Image Section */}
            <div class="col-lg-6 col-12 mb-4 mb-lg-0">
              <img
                src={aiprofile}
                alt="Abhishek Goswami"
                class="img-fluid d-none d-lg-block"
                loading="eager"
              />
              <img
                src={aiprofile}
                alt="Abhishek Goswami"
                class="img-fluid d-lg-none"
                loading="lazy"
              />
            </div>

            {/* Text Section */}
            <div class="col-lg-6 col-12 text-lg-start text-center text-mobile-start">
              {/* <h1 class="fs-2 display-5 mb-3"> */}
              <h1 class="fw-bold display-4 mb-3 text-mobile-start">
                Turning Vision Into Reality With Code <br /> And Quality.
              </h1>

              <p class="mb-4 text-muted text-justify text-style text-mobile-start">
                As a skilled full-stack developer, I am dedicated to turning
                ideas into innovative web applications. Explore my latest
                projects and articles, showcasing my expertise in React.js and
                web development.
              </p>

              {/* Resume Button */}
              <div class="d-flex justify-content-lg-start justify-content-center">
                <a
                  href="https://drive.google.com/drive/folders/1gENxFpFKjLsxUEw0GezFgwEsqHDLBy1P?usp=sharing"
                  target="_blank"
                  class="btn visit-btn px-4 py-2 fw-semibold d-flex align-items-center justify-content-center"
                >
                  résumé <LinkArrow class="ms-1" />
                </a>
              </div>
            </div>
          </div>
        </PageTransition>
      </div>

      {/* Light Bulb */}
      <div class="position-absolute bottom-0 end-0 p-4 d-none d-md-block">
        <img src={bulb} alt="bulb" style="width: 90px;" />
      </div>

      {/* Hire Me Button */}
      <div class="hire-wrapper">
        <HireMeButton />
      </div>
    </div>
  );
}
