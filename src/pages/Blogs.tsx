import { createSignal, For, onCleanup, onMount } from "solid-js";
import FeaturedBlogs from "../components/Featured Blogs/featuredblogs";
import blog1 from "../assets/blogs/first_blog.jpg";
// import blog1 from "../assets/DSC_3418.jpg";
import blog2 from "../assets/blogs/second_blog.jpg";
// import blog2 from "../assets/DSC_3428.jpg";
import article1 from "../assets/blogs/life_cycle_of_llm.png";
import article2 from "../assets/blogs/abdul_kalam_sir.jpg";
import article3 from "../assets/OR Gate.jpeg";
import article4 from "../assets/Screenshot (1).jpeg";
import AllArticles from "../components/Articles/AllArticles";
import "./Blogs.css";
import PageTransition from "../PageTransition";

export default function Blogs() {
  const featuredBlogs = [
    {
      coverImage: blog1,
      title: "Who Am I? — A Journey From Where I Began to Where I Stand",
      description: "A personal reflection on my journey from a small village in Tripura to the professional world and IIT Kharagpur. Through different stages of education, unfamiliar environments, challenges, and life-changing transitions, this is a story of growth, self-discovery, perseverance, and the person I am still becoming.",
      readTime: "8 minutes read",
      link: "https://abhishekgoswami.hashnode.dev/who-am-i-a-journey-from-where-i-began-to-where-i-stand",
    },
    {
      coverImage: blog2,
      title: "Beyond the Job Title — My Journey Through Work, Challenges and Growth",
      description: "A reflection on my professional journey, from my early beginnings at SIBIN to my corporate experience at TCS and my current role at IIT Kharagpur. Exploring the lessons, challenges, and transitions that shaped my technical skills, adaptability, and professional identity — a journey of continuous learning, growth, and discovering possibilities beyond a job title.",
      readTime: "10 minutes read",
      link: "https://abhishekgoswami.hashnode.dev/beyond-the-job-title-my-journey-through-work-challenges-and-growth",
    },
  ];

  const allArticles = [
    {
      title: "The Lifecycle of LLM — Building, Aligning, and Monitoring",
      hoverImage: article1,
      writtenDate: "Sep. 2026",
      readTime: "16 minutes read",
      link: "https://netflixtechblog.com/the-lifecycle-of-llm-as-a-judge-building-aligning-and-monitoring-at-scale-c95bd8283508",
    },
    {
      title: "The Man Who Inspires Me",
      hoverImage: article2,
      writtenDate: "Jan. 2026",
      readTime: "15 minutes read",
      link: "https://nisarfoundation.org/blog/dr-apj-abdul-kalam-biography",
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
                  link={blog.link}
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
