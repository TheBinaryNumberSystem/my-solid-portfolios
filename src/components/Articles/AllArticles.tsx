import { createSignal } from "solid-js";
import "./AllArticles.css";

type ArticleProps = {
  title: string;
  hoverImage: string;
  writtenDate: string;
  readTime: string;
  link: string;
};

const AllArticles = (props: ArticleProps) => {
  const [titleHovered, setTitleHovered] = createSignal(false);
  const [mousePos, setMousePos] = createSignal({ x: 0, y: 0 });
  let rowRef: HTMLAnchorElement | undefined;

  const handleMouseMove = (e: MouseEvent) => {
    const rect = rowRef?.getBoundingClientRect();
    if (!rect) return;
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <a
      ref={rowRef}
      href={props.link}
      target="_blank"
      rel="noopener noreferrer"
      class="article-row"
      onMouseMove={handleMouseMove}
    >
      <div
        class="preview-image"
        style={{
          opacity: titleHovered() ? "1" : "0",
          transform: titleHovered()
            ? `translate(${mousePos().x * 0.5}px, 45px) scale(1)`
            : `translate(${mousePos().x * 0.5}px, 35px) scale(0.92)`,
          "pointer-events": "none",
        }}
      >
        <img src={props.hoverImage} alt={props.title} loading="lazy" />
      </div>

      <div class="row-content">
        <div class="article-left">
          <div class="article-title-wrap">
            <h5
              class="article-title fw-bold"
              classList={{ "title-underlined": titleHovered() }}
              title={props.title}
              onMouseEnter={() => setTitleHovered(true)}
              onMouseLeave={() => setTitleHovered(false)}
            >
              {props.title}
            </h5>
          </div>
          <p class="article-read">{props.readTime}</p>
        </div>

        <p class="article-date">{props.writtenDate}</p>
      </div>
    </a>
  );
};

export default AllArticles;
