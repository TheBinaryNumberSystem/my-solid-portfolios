import { For } from "solid-js";
import "./BlogsSkeleton.css";

const BlogsSkeleton = () => {
  return (
    <div
      class="page-layout blogs-page blogs-skeleton"
      aria-busy="true"
      aria-label="Loading blogs"
    >
      {/* Header Skeleton */}
      <header class="mb-5 text-center mobile-single-line-header blogs-skeleton-header">
        <div class="skeleton-block blogs-skeleton-h1" />
        <div class="skeleton-block blogs-skeleton-subtitle" />
      </header>

      {/* Featured Blogs Skeleton */}
      <div class="row g-5 p-4 blogs-featured-row">
        <For each={[0, 1]}>
          {() => (
            <div class="col-12 col-md-6">
              <div class="blogs-skeleton-featured-card">
                <div class="skeleton-block blogs-skeleton-cover" />
                <div class="blogs-skeleton-featured-body">
                  <div class="skeleton-block blogs-skeleton-title-1" />
                  <div class="skeleton-block blogs-skeleton-title-2" />
                  <div class="skeleton-block blogs-skeleton-desc-line blogs-skeleton-desc-line--1" />
                  <div class="skeleton-block blogs-skeleton-desc-line blogs-skeleton-desc-line--2" />
                  <div class="skeleton-block blogs-skeleton-desc-line blogs-skeleton-desc-line--3" />
                  <div class="blogs-skeleton-read-footer">
                    <div class="skeleton-block blogs-skeleton-read-bar" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </For>
      </div>

      {/* All Articles Heading Skeleton */}
      <div class="skeleton-block blogs-skeleton-section-title" />

      {/* All Articles Skeleton */}
      <div class="row g-5 p-4">
        <For each={[0, 1, 2, 3]}>
          {() => (
            <div class="col-12 col-md-6">
              <div class="blogs-skeleton-article-card">
                <div class="blogs-skeleton-article-row">
                  <div class="blogs-skeleton-article-left">
                    <div class="skeleton-block blogs-skeleton-article-title" />
                    <div class="skeleton-block blogs-skeleton-article-read" />
                  </div>
                  <div class="skeleton-block blogs-skeleton-article-date" />
                </div>
              </div>
            </div>
          )}
        </For>
      </div>
    </div>
  );
};

export default BlogsSkeleton;
