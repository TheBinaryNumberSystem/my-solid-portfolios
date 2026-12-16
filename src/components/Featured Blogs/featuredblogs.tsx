import "./featuredblogs.css";

const FeaturedBlogs = (props: {
  coverImage: string;
  title: string;
  description: string;
  readTime: string;
  link: string;
}) => {
  return (
    <a
      href={props.link}
      target="_blank"
      rel="noopener noreferrer"
      class="blog-card d-flex flex-column h-100 text-decoration-none"
    >
      <div class="blog-card__img-wrapper">
        <img
          src={props.coverImage}
          alt={props.title}
          class="img-fluid"
          loading="lazy"
        />
      </div>
      <div class="blog-card__body d-flex flex-column flex-grow-1">
        <h5 class="blog-card__title hover:underline">{props.title}</h5>
        <p class="blog-card__desc">{props.description}</p>
        <p class="blog-card__read-time mb-0">{props.readTime}</p>
      </div>
    </a>
  );
};

export default FeaturedBlogs;
