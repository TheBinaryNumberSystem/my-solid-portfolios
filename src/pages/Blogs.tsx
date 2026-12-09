import { createSignal, For, onCleanup, onMount } from "solid-js";
import FeaturedBlogs from "../components/Featured Blogs/featuredblogs";
import blog1 from "../assets/DSC_3418.jpg";
import blog2 from "../assets/DSC_3428.jpg";
import article1 from "../assets/NOT Gate.jpeg";
import article2 from "../assets/Full-Subtractor.jpeg";
import article3 from "../assets/OR Gate.jpeg";
import article4 from "../assets/Screenshot (1).jpeg";
import AllArticles from "../components/Articles/AllArticles";
import "./Blogs.css";
import PageTransition from "../PageTransition";

export default function Blogs() {
  const featuredBlogs = [
    {
      coverImage: blog1,
      title: "My First Blog",
      description:
        "This is my first blog post. I am excited to share my thoughts and ideas with the world. This is my first blog post. I am excited to share my thoughts and ideas with the world. This is my first blog post. I am excited to share my thoughts and ideas with the world.",
      readTime: "5 minutes read",
    },
    {
      coverImage: blog2,
      title: "My Second Blog",
      description:
        "This is my second blog post. I am excited to share my thoughts and ideas with the world.",
      readTime: "10 minutes read",
    },
  ];

  const allArticles = [
    {
      title: "Title-01",
      hoverImage: article1,
      writtenDate: "Mar. 2026",
      readTime: "6 minutes read",
      link: "https://abhishekgoswamiportfolio.vercel.app/blogs",
    },
    {
      title: "Title-02",
      hoverImage: article2,
      writtenDate: "Jan. 2026",
      readTime: "7 minutes read",
      link: "https://abhishekgoswamiportfolio.vercel.app/blogs",
    },
    {
      title: "Lorem Ipsum Dolor Sit Amet Elit iheiu uefiusyf ueruiewy",
      hoverImage: article3,
      writtenDate: "Dec. 2025",
      readTime: "4 minutes read",
      link: "https://abhishekgoswamiportfolio.vercel.app/blogs",
    },
    {
      title: "Title-04",
      hoverImage: article4,
      writtenDate: "June 2026",
      readTime: "12 minutes read",
      link: "https://abhishekgoswamiportfolio.vercel.app/blogs",
    },
  ];

  return (
    <PageTransition>
      <div class="page-layout blogs-page">
        {/* Header */}
        <header class="mb-5 text-center mobile-single-line-header">
          <h1 class="fw-bold display-5 mb-3">Words Can Change The World!</h1>
          <p class="text-muted fs-5">
            Expression is the powerful key that unlocks the endless world of thoughts and possibilities.
          </p>
        </header>

        {/* Featured Blogs */}
        <div class="row g-5 p-4 blogs-featured-row">
          <For each={featuredBlogs}>
            {(blog) => (
              <div class="col-12 col-md-6">
                <FeaturedBlogs
                  coverImage={blog.coverImage}
                  title={blog.title}
                  description={blog.description}
                  readTime={blog.readTime}
                />
              </div>
            )}
          </For>
        </div>

        {/* All Articles */}
        <h2 class="fw-bold display-7 mb-3 text-center mt-5 text-decoration-underline">
          All Articles
        </h2>
        <div class="row g-5 p-4">
          <For each={allArticles}>
            {(article, index) => {
              const [visible, setVisible] = createSignal(false);
              let slotRef: HTMLDivElement | undefined;

              onMount(() => {
                if (!slotRef) return;
                const observer = new IntersectionObserver(
                  ([entry]) => {
                    if (entry.isIntersecting) {
                      setVisible(true);
                      observer.disconnect();
                    }
                  },
                  { threshold: 0.15 },
                );
                observer.observe(slotRef);
                onCleanup(() => observer.disconnect());
              });

              return (
                <div
                  ref={slotRef}
                  class="col-12 col-md-6 article-slot"
                  classList={{ "is-visible": visible() }}
                >
                  <div
                    class="article-reveal"
                    style={{ "transition-delay": `${index() * 90}ms` }}
                  >
                    <AllArticles
                      title={article.title}
                      hoverImage={article.hoverImage}
                      writtenDate={article.writtenDate}
                      readTime={article.readTime}
                      link={article.link}
                    />
                  </div>
                </div>
              );
            }}
          </For>
        </div>
      </div>
    </PageTransition >
  );
}
