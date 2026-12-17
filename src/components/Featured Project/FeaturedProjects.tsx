import { For, type Component } from "solid-js";
import "./FeaturedProjects.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import projectImg from "../../assets/projects/nextgen_auth-100kb.jpeg";
import SkeletonImage from "../Skeleton/SkeletonImage";

const features = [
  "Full-stack serverless auth with Next.js 16, Auth.js v5, Prisma, and Neon PostgreSQL.",
  "Credentials, Google, and GitHub OAuth with account-linking protection.",
  "Tokenized email verification and 2FA OTP delivery via automated email.",
  "Role-Based Access Control across Server Components, API routes, and Server Actions.",
  "Strict password and anti-reuse rules with real-time form validation.",
];

const techStack = [
  "Neon PostgreSQL",
  "Auth.js v5",
  "Prisma ORM",
  "TypeScript",
  "Resend",
  "Nodemailer",
];

const FeaturedProjectCard: Component = () => {
  return (
    <div class="w-100 my-4">
      <div class="card position-relative feature-project-card">
        <div class="row g-4 g-lg-5 align-items-center">
          {/* Left: Browser Mockup Frame */}
          <div class="col-lg-6">
            <div class="browser-mockup">
              <div class="browser-mockup-bar" aria-hidden="true">
                <span class="browser-dot"></span>
                <span class="browser-dot"></span>
                <span class="browser-dot"></span>
              </div>
              <div class="browser-mockup-body">
                <SkeletonImage
                  src={projectImg}
                  alt="NextGen Authentication System"
                  imgClass="w-100 h-100 browser-mockup-img"
                />
              </div>
            </div>
          </div>

          {/* Right: Project Details */}
          <div class="col-lg-6 d-flex flex-column align-items-start">
            <div class="featured-header">
              <span class="featured-badge mb-2">Featured Project</span>

              <h2 class="fw-bold mb-2 featured-project-title">
                NextGen Authentication System
              </h2>
            </div>

            <ul class="featured-project-list mb-3">
              <For each={features}>
                {(item) => (
                  <li>
                    <i class="bi bi-check-circle featured-check-icon" aria-hidden="true"></i>
                    <span>{item}</span>
                  </li>
                )}
              </For>
            </ul>

            <div class="featured-tech-stack mb-4">
              <For each={techStack}>
                {(tech) => <span class="featured-tech-pill">{tech}</span>}
              </For>
            </div>

            <div class="d-flex flex-wrap align-items-center gap-3 pt-2 featured-actions">
              <a
                href="https://nextgen-authjs-js.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                class="featured-visit-btn"
              >
                <span>Visit Project</span>
                <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
              <a
                href="https://github.com/TheBinaryNumberSystem/NextGen-Auth"
                target="_blank"
                rel="noopener noreferrer"
                class="featured-github-btn"
              >
                <i class="bi bi-github" aria-hidden="true"></i>
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjectCard;
