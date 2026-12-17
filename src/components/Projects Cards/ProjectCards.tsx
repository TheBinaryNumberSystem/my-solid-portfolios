import type { Component } from "solid-js";
import "./ProjectCards.css";
import { LinkArrow } from "../Icons/icons";
import SkeletonImage from "../Skeleton/SkeletonImage";

type ProjectCardsProps = {
  image: string;
  title: string;
  description: string;
  visitLink: string;
  githubLink: string;
};

const ProjectCards: Component<ProjectCardsProps> = (props) => {
  return (
    <div
      class="card border-0 p-3 project-card"
      style={{
        width: "20rem",
        "border-radius": "18px",
      }}
    >
      {/* Top Image */}
      <div class="rounded-4 project-card-image-wrapper">
        <SkeletonImage
          src={props.image}
          alt={props.title}
          imgClass="card-img-top project-card-image"
        />
      </div>

      {/* Card Body */}
      <div class="card-body px-1 pt-3 project-card-body">
        <h5 class="fw-bold mb-2 two-line-truncate">{props.title}</h5>

        <p
          class="text-muted mb-3 three-line-truncate text-justify"
          style={{ "font-size": "14px" }}
        >
          {props.description}
        </p>

        {/* Bottom Buttons */}
        <div class="d-flex align-items-center gap-3 project-card-buttons">
          {/* <a
            href={props.visitLink}
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-dark px-4 py-2 fw-semibold flex-grow-1"
            style={{
              "border-radius": "10px",
            }}
          >
            Visit
          </a> */}
          <a
            href={props.visitLink}
            target="_blank"
            rel="noopener noreferrer"
            class="visit-btn gap-2 px-4 py-2 fw-semibold flex-grow-1 text-center text-decoration-none"
          >
            <span>Visit</span>
            <LinkArrow width="18" height="18" aria-hidden="true" />
          </a>

          <a
            href={props.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
            style={{
              width: "42px",
              height: "42px",
            }}
          >
            <i class="bi bi-github" style={{ "font-size": "1.5rem" }}></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCards;

// import type { Component } from "solid-js";
// import "./ProjectCards.css";

// type ProjectCardsProps = {
//   image: string;
//   title: string;
//   description: string;
//   visitLink: string;
//   githubLink: string;
// };

// const ProjectCards: Component<ProjectCardsProps> = (props) => {
//   return (
//     <div
//       class="card border-0 shadow-sm p-3"
//       style={{
//         width: "20rem",
//         "border-radius": "18px",
//       }}
//     >
//       {/* Top Image */}
//       <img
//         src={props.image}
//         alt={props.title}
//         class="card-img-top rounded-4"
//         style={{
//           height: "180px",
//           "object-fit": "cover",
//         }}
//       />

//       {/* Card Body */}
//       <div class="card-body px-1 pt-3">
//         <h5 class="fw-bold mb-2 two-line-truncate">{props.title}</h5>

//         <p
//           class="text-muted mb-3 three-line-truncate text-justify"
//           style={{ "font-size": "14px" }}
//         >
//           {props.description}
//         </p>

//         {/* Bottom Buttons */}
//         <div class="d-flex align-items-center gap-3">
//           <a
//             href={props.visitLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             class="btn btn-dark px-4 py-2 fw-semibold flex-grow-1"
//             style={{
//               "border-radius": "10px",
//             }}
//           >
//             Visit
//           </a>

//           <a
//             href={props.githubLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             class="btn btn-outline-dark rounded-circle d-flex align-items-center justify-content-center"
//             style={{
//               width: "42px",
//               height: "42px",
//             }}
//           >
//             <i class="bi bi-github"></i>
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProjectCards;
