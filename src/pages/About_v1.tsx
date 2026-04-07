import type { Component } from "solid-js";
import "./About.css";
import profileImg from "../assets/DSC_3418.JPG";
import Experience from "../components/Experience/Experience";
import Skills from "../components/Skills/Skills";
import Education from "../components/Education/Education";
import Achievements from "../components/Achievements/Achievements";
import ProfileFlip from "../components/ProfileFlip/ProfileFlip";
import profileImg3 from "../assets/trump-donald-trump.gif";
import PageTransition from "../PageTransition";
// import Transition from "../components/Transition/Transition";

const About: Component = () => {
  return (
    <>
      <PageTransition>
        {/* <Transition /> */}
        <div class="container my-5 about-page">
          {/* Header */}
          <header class="mb-5 text-center">
            <h1 class="fw-bold display-5 mb-3">Passion Fuels Purpose!</h1>
            <p class="text-muted fs-5">
              Building meaningful software through curiosity, discipline, and
              continuous learning.
            </p>
          </header>

          {/* About + Image */}
          <div class="row align-items-center mb-5">
            {/* Text */}
            <div class="col-12 col-md-8 order-2 order-md-1 p-4">
              <h2 class="fw-bold mb-3">About Me</h2>

              <p class="text-justify fs-6">
                Hi! I'm <span class="fw-bold fst-italic">Abhishek</span> — a
                software engineer who enjoys turning ideas into clean, scalable,
                and user-focused web applications. I care deeply about writing
                maintainable code, building thoughtful interfaces, and
                continuously improving my craft through real-world projects.
                Born and raised in a Muslim family in Rameswaram, Tamil Nadu,
                Kalam studied physics and aerospace engineering. He spent the
                next four decades as a scientist and science administrator,
                mainly at the Defence Research and Development Organisation
                (DRDO) and Indian Space Research Organisation (ISRO).
              </p>

              <p class="text-justify fs-6">
                I enjoy working across the{" "}
                <span class="fw-bold">full stack</span>, with a focus on modern{" "}
                <span class="fw-bold">JavaScript frameworks</span>, strong
                fundamentals, and writing maintainable code. I believe in
                continuous learning and improving through hands-on projects. And
                was intimately involved in India's civilian space programme and
                military missile development efforts. He was known as the
                "Missile Man of India" for his work on the development of
                ballistic missile
              </p>

              <p class="text-justify fs-6">
                My goal is to grow as a{" "}
                <span class="fw-bold">software engineer</span> and make a
                positive impact on the world through my work. Launch vehicle
                technology. He also played a pivotal organisational, technical,
                and political role in Pokhran-II nuclear tests in 1998, India's
                second such test after the first test in 1974.
              </p>
              <p class="text-justify fs-6">
                He served as the 11th President of India from 2002 to 2007. A
                career scientist who never held political office before becoming
                president, Kalam was widely regarded as the "People's
                President". He was honoured with India's three highest civilian
                awards: the Padma Vibhushan in 1990, the Padma Bhushan in 1981
                and the Bharat Ratna in 2008.
              </p>
            </div>

            {/* Image */}
            <div class="col-12 col-md-auto order-1 order-md-2 ms-md-auto d-flex justify-content-center d-md-block mb-4 mb-md-0">
              <ProfileFlip frontImg={profileImg} backImg={profileImg3} />
            </div>
          </div>
          <Achievements />
          <Experience />
          <Skills />
          <Education />
        </div>
      </PageTransition>
    </>
  );
};

export default About;
