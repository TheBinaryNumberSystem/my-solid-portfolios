import "../../pages/Home.css";
import "./HomeSkeleton.css";

const HomeSkeleton = () => {
  return (
    <div
      class="container-fluid home-wrapper mobile-min-vh-auto d-flex align-items-start align-items-lg-center px-0 pt-4 pt-lg-0 position-relative"
      aria-busy="true"
      aria-label="Loading home page"
    >
      <div class="home-layout">
        <div class="home-row">
          <div class="home-img-col">
            <div class="skeleton-block home-skeleton-img" />
          </div>

          <div class="home-text-col home-skeleton-text-col">
            <div class="skeleton-block home-skeleton-title-1" />
            <div class="skeleton-block home-skeleton-title-2" />

            <div class="home-skeleton-pills">
              <div class="skeleton-block home-skeleton-pill home-skeleton-pill--1" />
              <div class="skeleton-block home-skeleton-pill home-skeleton-pill--2" />
              <div class="skeleton-block home-skeleton-pill home-skeleton-pill--3" />
            </div>

            <div class="skeleton-block home-skeleton-btn" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeSkeleton;
