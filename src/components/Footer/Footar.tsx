import type { Component } from "solid-js";
import "./Footar.css";
import { FaRegularHeart } from "solid-icons/fa";

const Footar: Component = () => {
  return (
    <footer class="background text-dark padding-y-4 fw-medium footer-border-top">
      <div class="container">
        <ul class="list-unstyled mb-0 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 text-center text-md-start fs-5 ls-1">
          <li>{new Date().getFullYear()} © All rights reserved.</li>

          <li>
            Built with <FaRegularHeart style={{ color: "#fb8181" }} /> by{" "}
            <a
              href="https://www.instagram.com/the_binary_number_system?igsh=NjVvcjZuNHJkejI3"
              target="_blank"
              rel="noopener noreferrer"
              class="fw-bold text-decoration-underline cursor-pointer ls-2 text-dark"
            >
              Abhishek
            </a>
          </li>

          {/* <li class="cursor-pointer text-decoration-underline">Contact Me</li> */}
          <li>
            <a
              href="mailto:myselfabhi27@gmail.com?subject=Contact%20from%20Portfolio&body=Hi%20Abhishek,%0D%0A%0D%0AI%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.%0D%0A"
              class="cursor-pointer text-decoration-underline text-dark"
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
