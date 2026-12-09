import "./HireMe.css";

export default function HireMeButton() {
  const subject = encodeURIComponent("Reaching out from your Portfolio - Abhishek");
  const body = encodeURIComponent(
    "Hi Abhishek,\n\nI just came across your portfolio, and I liked your work! I would love to connect with you regarding a potential opportunity.\n\nLooking forward to hearing from you.\n\n\nRegards,\n",
  );
  const mailtoHref = `mailto:myselfabhi27@gmail.com?subject=${subject}&body=${body}`;

  const text = "Software Engineer • Web Developer • Quality Engineer • ";

  return (
    <a
      href={mailtoHref}
      class="hire-container"
      aria-label="Send an email to Abhishek"
    >
      <div class="center-btn">Hire Me</div>

      {/* SVG Circular Text */}
      <svg class="circle-svg" viewBox="0 0 200 200">
        <defs>
          <path
            id="circlePath"
            d="M 100,100 m -73,0 a 73,73 0 1,1 146,0 a 73,73 0 1,1 -146,0"
          />
        </defs>

        <text class="circle-text-svg" textLength="456">
          <textPath href="#circlePath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
    </a>
  );
}
