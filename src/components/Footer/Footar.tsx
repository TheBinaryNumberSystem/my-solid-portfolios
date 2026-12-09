import type { Component } from "solid-js";
import "./Footar.css";
import { FaRegularHeart } from "solid-icons/fa";

const Footar: Component = () => {
  const subject = encodeURIComponent("Contact from Portfolio");
  const body = encodeURIComponent(
    "Hi Abhishek,\n\nI visited your portfolio and would like to connect.\n\n\nRegards,\n"
  );

  return (
    <footer class="background text-dark padding-y-4 fw-medium footer-border-top">
      <div class="container">
        <ul class="list-unstyled mb-0 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start fs-5 ls-1">
          <li>{new Date().getFullYear()} © All rights reserved.</li>

          <li>
            Built without <FaRegularHeart style={{ color: "#fb8181" }} /> by{" "}
            <a
              href="https://www.instagram.com/the_binary_number_system?igsh=NjVvcjZuNHJkejI3"
              target="_blank"
              rel="noopener noreferrer"
              class="fw-bold text-decoration-underline cursor-pointer ls-2 text-dark"
            >
              Abhishek
            </a>
          </li>

          <li>
            <a href={`mailto:myselfabhi27@gmail.com?subject=${subject}&body=${body}`}
              class="text-dark text-decoration-underline cursor-pointer"
            >
              Contact Me
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footar;
