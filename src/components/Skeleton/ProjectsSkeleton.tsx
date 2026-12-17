import { For } from "solid-js";
import "./ProjectsSkeleton.css";

const ProjectsSkeleton = () => {
  return (
    <div
      class="page-layout"
      aria-busy="true"
      aria-label="Loading projects page"
    >
      {/* Header Skeleton */}
      <header class="mb-5 text-center mobile-single-line-header page-skeleton-header">
        <div class="skeleton-block page-skeleton-h1" />
        <div class="skeleton-block page-skeleton-subtitle" />
      </header>

      {/* Featured Project Skeleton */}
      <div class="w-100 my-4">
        <div class="projects-skeleton-featured">
          <div class="row g-4 g-lg-5 align-items-center">
            <div class="col-lg-6">
              <div class="projects-skeleton-mockup">
                <div class="projects-skeleton-mockup-bar" aria-hidden="true">
                  <span class="projects-skeleton-dot" />
                  <span class="projects-skeleton-dot" />
                  <span class="projects-skeleton-dot" />
                </div>
                <div class="skeleton-block projects-skeleton-mockup-body" />
              </div>
            </div>

            <div class="col-lg-6 d-flex flex-column align-items-start">
              <div class="skeleton-block projects-skeleton-badge" />
              <div class="skeleton-block projects-skeleton-featured-title" />
              <For each={[0, 1, 2, 3]}>
                {() => (
                  <div class="skeleton-block projects-skeleton-feature-line" />
                )}
              </For>
              <div class="projects-skeleton-pills">
                <For each={[0, 1, 2, 3]}>
                  {() => <div class="skeleton-block projects-skeleton-pill" />}
                </For>
              </div>
              <div class="projects-skeleton-actions">
                <div class="skeleton-block projects-skeleton-action-btn" />
                <div class="skeleton-block projects-skeleton-action-btn" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Cards Grid Skeleton (12 on desktop, 6 on mobile via CSS) */}
      <div class="projects-skeleton-grid">
        <For each={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]}>
          {() => (
            <div class="projects-skeleton-card">
              <div class="skeleton-block projects-skeleton-card-img" />
              <div class="projects-skeleton-card-body">
                <div class="skeleton-block projects-skeleton-card-title" />
                <div class="skeleton-block projects-skeleton-card-desc projects-skeleton-card-desc--1" />
                <div class="skeleton-block projects-skeleton-card-desc projects-skeleton-card-desc--2" />
                <div class="skeleton-block projects-skeleton-card-desc projects-skeleton-card-desc--3" />
                <div class="projects-skeleton-card-buttons">
                  <div class="skeleton-block projects-skeleton-card-btn" />
                  <div class="skeleton-block projects-skeleton-card-btn" />
                </div>
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  );
};

export default ProjectsSkeleton;
