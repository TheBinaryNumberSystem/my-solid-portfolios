import { For } from "solid-js";
import FeaturedBlogs from "../components/Featured Blogs/featuredblogs";
import blog1 from "../assets/DSC_3418.JPG";
import blog2 from "../assets/DSC_3428.JPG";
import article1 from "../assets/NOT Gate.png";
import article2 from "../assets/Full-Subtractor.png";
import article3 from "../assets/OR Gate.png";
import article4 from "../assets/Screenshot (1).png";
import AllArticles from "../components/Articles/AllArticles";
import "./Blogs.css";
import { Motion } from "@motionone/solid";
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
      <div class="container mt-5">
        {/* Header */}
        <header class="mb-5 text-center">
          <h1 class="fw-bold display-5 mb-3">Words Can Change The World!</h1>
          <p class="text-muted fs-5">
            Expression is the key to unlock the world of thoughts.
          </p>
        </header>

        {/* Featured Blogs */}
        <div class="row g-5 p-4">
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
        {/* <div class="row g-5 p-4">
        <For each={allArticles}>
          {(article) => (
            <div class="col-12 col-md-6">
              <AllArticles
                title={article.title}
                hoverImage={article.hoverImage}
                writtenDate={article.writtenDate}
                readTime={article.readTime}
                link={article.link}
              />
            </div>
          )}
        </For>
      </div> */}
        <div class="row g-5 p-4">
          <For each={allArticles}>
            {(article) => (
              <div class="col-12 col-md-6">
                <Motion.div
                  initial={{ y: 200, opacity: 0 }}
                  inView={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5, easing: "ease-in-out" }}
                  inViewOptions={{ once: true }}
                >
                  <AllArticles
                    title={article.title}
                    hoverImage={article.hoverImage}
                    writtenDate={article.writtenDate}
                    readTime={article.readTime}
                    link={article.link}
                  />
                </Motion.div>
              </div>
            )}
          </For>
        </div>
      </div>
    </PageTransition >
  );
}
