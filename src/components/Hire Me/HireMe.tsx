import "./HireMe.css";

export default function HireMeButton() {
  const handleClick = () => {
    const subject = encodeURIComponent("Hiring Inquiry");
    const body = encodeURIComponent(
      "Hi Abhishek,\n\nI came across your portfolio and would like to connect with you regarding an opportunity.\n\nThanks.",
    );

    window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
  };

  // const text = "Web Developer • Quality Engineer • ";
  // const text = "Web Developer • Quality Engineer •";
  // const text = "Web Developer • Quality Engineer • Web Developer • Quality Engineer • ";
  const text = "Software Engineer • Web Developer • Quality Engineer • ";

  return (
    <div class="hire-container">
      <div class="center-btn" onClick={handleClick}>
        Hire Me
      </div>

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
    </div>
  );
}
