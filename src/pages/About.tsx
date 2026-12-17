import { Show, type Component } from "solid-js";
import "./About.css";
import profileImg from "../assets/DSC_3418.jpg";
import Experience from "../components/Experience/Experience";
import Skills from "../components/Skills/Skills";
import OperationalSkills from "../components/OperationalSkills/OperationalSkills";
import Education from "../components/Education/Education";
import Achievements from "../components/Achievements/Achievements";
import ProfileFlip from "../components/ProfileFlip/ProfileFlip";
import profileImg3 from "../assets/trump-donald-trump.gif";
import AboutSkeleton from "../components/Skeleton/AboutSkeleton";
import { usePageSkeleton } from "../hooks/usePageSkeleton";
import PageTransition from "../PageTransition";
// import Transition from "../components/Transition/Transition";

const About: Component = () => {
  const showSkeleton = usePageSkeleton([profileImg, profileImg3]);

  return (
    <PageTransition>
      <Show when={!showSkeleton()} fallback={<AboutSkeleton />}>
        <div class="page-layout about-page">
        {/* Header */}
        <header class="mb-5 text-center mobile-single-line-header">
          <h1 class="fw-bold display-5 mb-3">Engineering Beyond Code!</h1>
          <p class="text-muted fs-5">
            Exploring AI, building software, ensuring quality, and driving innovation.
          </p>
        </header>

        {/* About + Image */}
        <div class="row align-items-center mb-5">
          {/* Text */}
          <div class="col-12 col-md-8 order-2 order-md-1 p-4">
            <h2 class="fw-bold mb-3">About Me</h2>

            
<p class="text-justify fs-6">
  Hi! I'm <span class="fw-bold fst-italic">Abhishek Goswami</span> — a
  Software Engineer passionate about building intelligent, scalable, and
  reliable software solutions. My professional journey spans{" "}
  <span class="fw-bold">
    Software Development, Quality Assurance, Test Automation, and Software
    Operations
  </span>
  , giving me a broader perspective on the software development lifecycle.
</p>

<p class="text-justify fs-6">
  Currently, I work as a{" "}
  <span class="fw-bold">Software Engineer at IIT Kharagpur</span>,
  contributing to software development, application operations, and the
  integration of digital solutions within the institute's ecosystem. My
  role involves bridging technical development with operational
  coordination to help deliver and maintain reliable applications.
</p>

<p class="text-justify fs-6">
  Previously, I worked at{" "}
  <span class="fw-bold">
    Tata Consultancy Services (TCS)
  </span>{" "}
  as a QA Engineer, where I gained hands-on experience in functional and
  end-to-end testing, API testing, test automation, and AI-assisted quality
  engineering. I have worked with technologies and tools such as{" "}
  <span class="fw-bold">
    Playwright, Robot Framework, Postman, and Jira
  </span>
  , with an emphasis on improving testing efficiency and software
  reliability.
</p>

<p class="text-justify fs-6">
  My technical interests extend across{" "}
  <span class="fw-bold">
    Full-Stack Development, Artificial Intelligence, Automation, and
    modern software engineering practices
  </span>
  . I enjoy exploring emerging technologies, experimenting with ideas,
  and building practical solutions that address real-world problems.
  I believe great software is not just about writing code — it's about
  solving the right problems, ensuring quality, and continuously evolving
  with technology. My goal is to keep learning, engineering meaningful
  solutions, and creating an impact through technology.
</p>

{/* <p class="text-justify fs-6">I believe great software is not just about writing code — it's about solving the right problems, ensuring quality, and continuously evolving with technology.</p>

<p class="text-justify fs-6"><span class="fw-bold">My goal is to keep learning, engineering meaningful solutions, and creating an impact through technology.</span></p> */}
          </div>

          {/* Image */}
          <div class="col-12 col-md-auto order-1 order-md-2 ms-md-auto d-flex justify-content-center d-md-block mb-4 mb-md-0">
            <ProfileFlip frontImg={profileImg} backImg={profileImg3} />
          </div>
        </div>
        <Achievements />
        <Experience />
        <Skills />
        <OperationalSkills />
        <Education />
        </div>
      </Show>
    </PageTransition>
  );
};

export default About;
