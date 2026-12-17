import { For } from "solid-js";
import "../../pages/About.css";
import "./AboutSkeleton.css";

const AboutSkeleton = () => {
  return (
    <div
      class="page-layout about-page"
      aria-busy="true"
      aria-label="Loading about page"
    >
      {/* Header Skeleton */}
      <header class="mb-5 text-center mobile-single-line-header page-skeleton-header">
        <div class="skeleton-block page-skeleton-h1" />
        <div class="skeleton-block page-skeleton-subtitle" />
      </header>

      {/* Bio + Circular Profile Skeleton */}
      <div class="row align-items-center mb-5">
        <div class="col-12 col-md-8 order-2 order-md-1 p-4">
          <div class="skeleton-block about-skeleton-heading" />
          <For each={[0, 1, 2, 3]}>
            {() => (
              <div class="about-skeleton-paragraph">
                <div class="skeleton-block about-skeleton-line about-skeleton-line--full" />
                <div class="skeleton-block about-skeleton-line about-skeleton-line--94" />
                <div class="skeleton-block about-skeleton-line about-skeleton-line--78" />
              </div>
            )}
          </For>
        </div>

        <div class="col-12 col-md-auto order-1 order-md-2 ms-md-auto d-flex justify-content-center d-md-block mb-4 mb-md-0">
          <div class="skeleton-block about-skeleton-avatar" />
        </div>
      </div>

      {/* Achievements Row Skeleton */}
      <div class="row text-center g-4">
        <For each={[0, 1, 2]}>
          {() => (
            <div class="col-md-4">
              <div class="p-4 border rounded h-100 about-skeleton-stat-card">
                <div class="skeleton-block about-skeleton-stat-num" />
                <div class="skeleton-block about-skeleton-stat-label" />
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  );
};

export default AboutSkeleton;
