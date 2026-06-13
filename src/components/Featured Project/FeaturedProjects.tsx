import type { Component } from "solid-js";
import "./FeaturedProjects.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import projectImg from "../../assets/DSC_3428.JPG";

const FeaturedProjectCard: Component = () => {
  return (
    <div class="container p-4 my-5">
      <div
        // class="card shadow-all p-4 position-relative overflow-hidden feature-project-card"
        class="card p-4 position-relative overflow-hidden feature-project-card"
        style={{ "border-radius": "20px", border: "2px solid #e957b3ff" }}
      >
        <span class="featured-ribbon">Featured</span>

        <div class="row g-4 align-items-stretch">
          <div class="col-md-6 position-relative" style={{ "z-index": "1" }}>
            <img
              src={projectImg}
              alt="Project"
              class="img-fluid rounded-4"
              loading="lazy"
            />
          </div>

          <div class="col-md-6 d-flex flex-column">
            <h2 class="fw-bold mb-3">
              dEstate: A MERN Full Stack Real Estate Application
            </h2>

            {/* <ul
              class="text-muted mb-3 featured-project-list"
              style={{ "margin-right": "2.5rem" }}
            > */}
            <ul
              class="text-muted mb-3 featured-project-list d-flex flex-column justify-content-center"
              style={{ flex: "1" }}
            >
              <li>Built using MERN stack with authentication.</li>
              <li>Implemented dynamic routing for smooth navigation.</li>
              <li>Added CRUD operations for property listings.</li>
              <li>Designed a clean and responsive user interface.</li>
              <li>Focused on seamless end-to-end user experience.</li>
              <li>Focused on seamless end-to-end user experience.</li>
            </ul>

            <div class="d-flex align-items-center gap-3 mt-auto pt-3">
              <a
                href="#"
                class="btn btn-dark px-4 py-2 rounded-3 fw-semibold w-100 letter-spacing-3"
              >
                Visit Project
              </a>
              <a
                href="#"
                class="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                style={{ width: "45px", height: "45px" }}
              >
                <i class="bi bi-github" style={{ "font-size": "1.8rem" }}></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedProjectCard;
