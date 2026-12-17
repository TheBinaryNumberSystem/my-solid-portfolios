import FeaturedProjects from "../components/Featured Project/FeaturedProjects";
import ProjectCards from "../components/Projects Cards/ProjectCards";
import projectImg1 from "../assets/projects/destate_portfolio_cover_1.jpg";
// import projectImg1 from "../assets/projects/destate_cover_3.jpg";
import projectImg2 from "../assets/projects/taskflow_cover_dark.jpg";
// import projectImg2 from "../assets/projects/taskflow_ui_cover.jpg";
import projectImg3 from "../assets/projects/aspnet_core_crud_auth_cover.jpg";
// import projectImg3 from "../assets/projects/aspnet_crud_auth_thumbnail_1796889048930.jpg";
import projectImg4 from "../assets/projects/exam_prep_pdf_gen.jpg";
import projectImg5 from "../assets/projects/cover.jpg";
import projectImg6 from "../assets/projects/react_pizza_menu_card.jpg";
import projectImg7 from "../assets/projects/far_away_cover.jpg";
// import projectImg7 from "../assets/projects/far_away.png";
import projectImg8 from "../assets/projects/eat_n_split_cover_1796901272848.jpg";
import projectImg9 from "../assets/projects/usepopcorn_cover_1796969581205.jpg";
import projectImg10 from "../assets/projects/tab_component_1.jpg";
import projectImg11 from "../assets/projects/react_quiz.jpg";
import projectImg12 from "../assets/projects/atomic_blog_1.jpg";
import projectImg13 from "../assets/projects/workout_timer.jpg";
import projectImg14 from "../assets/projects/react_redux_bank.jpg";
import projectImg15 from "../assets/projects/crud_app_react_cover.jpg";
import projectImg16 from "../assets/projects/react_code_editor.jpg";
import projectImg17 from "../assets/projects/omnifood_cover.jpg";
import projectImg18 from "../assets/projects/worldwise_cover.jpg";
import projectImg19 from "../assets/projects/forkify_cover.jpg";
// import projectImg20 from "../assets/projects/mapty_cover.jpg";
import projectImg21 from "../assets/projects/cover copy.jpg";
import projectImg22 from "../assets/projects/bankist_app_cover.jpg";
import projectImg23 from "../assets/projects/html_blog_cover.jpg";
import projectImg24 from "../assets/projects/lisbon_chair_shop_cover.jpg";
import projectImg25 from "../assets/projects/guess_my_number.jpg";
import projectImg26 from "../assets/projects/modal_window.jpg";
import projectImg27 from "../assets/projects/pig_game.jpg";
import projectImg28 from "../assets/projects/next_portfolio_cover.jpg";
// import projectImg3 from "../assets/projects/aspnet_crud_n_auth.jpg";
// import projectImg from "../assets/projects/destate.jpeg";
// import anotherImg from "../assets/DSC_3418.jpg";
import { createSignal, For, onCleanup, onMount, Show } from "solid-js";
import ProjectsSkeleton from "../components/Skeleton/ProjectsSkeleton";
import { usePageSkeleton } from "../hooks/usePageSkeleton";
import PageTransition from "../PageTransition";
import "./Projects.css";

const projects = [
  {
    image: projectImg1,
    title: "dEstate: A MERN Full Stack Real Estate Application",
    description:
      "Developed a full-stack web application utilizing MERN stack, featuring user authentication, dynamic routing, and CRUD operations for listings, ensuring a seamless user experience.",
    visitLink: "https://destate-real-estate.vercel.app",
    githubLink: "https://github.com/your-repo",
  },
  {
    image: projectImg2,
    title: "TaskFlow — Task Management System",
    description: "A TypeScript/JavaScript-powered task management platform built with React and Node.js microservices for secure task tracking and workflow organization.",
    visitLink: "https://client-dusky-eight-76.vercel.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/TaskFlow-Task_Management_System",
  },
  {
    image: projectImg5,
    title: "Interactive Stepper Component in React",
    description: "Implemented a collapsible 3-step interactive stepper (Steps) with Previous/Next navigation, active step indicators, and reusable StepMessage and Button components using useState and children props.",
    visitLink: "https://zesty-fox-81876e.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Stepper_in_React",
  },
  {
    image: projectImg6,
    title: "Fast React Pizza Co. — Pizza Menu Card in React",
    description: "A responsive React 18 pizza restaurant menu card featuring dynamic menu rendering, sold-out item indicators, and live time-based open/closed store status.",
    visitLink: "https://fast-react-pizza-byabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Pizza_Menu_Card_in_React",
  },
  {
    image: projectImg7,
    title: "Far Away — Smart Travel Packing List",
    description: "A clean React packing checklist to add trip items, sort gear, and track packing progress in real time.",
    visitLink: "https://jocular-torte-915a7d.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Far_Away---Pack_Your_Backpack",
  },
  {
    image: projectImg8,
    title: "Eat-n-Split — Shared Expense & Bill Splitter",
    description: "Eat-n-Split is an interactive React web application for managing shared expenses and splitting bills with friends. You can add new friends with custom avatars, enter a bill total along with each person's share, choose who paid, and instantly see color-coded running balances (₹) showing who owes whom. Built with React 18 and clean CSS Grid layouts for a fast, responsive experience.",
    visitLink: "https://soft-pony-c75c6b.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Eat-n-Split",
  },
  {
    image: projectImg9,
    title: "usePopcorn — Movie Discovery & Watchlist App",
    description: "A responsive React movie search and watchlist tracker powered by the OMDb API, featuring custom 10-star ratings, live stats, and persistent localStorage storage.",
    visitLink: "https://marvelous-donut-32f907.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/UsePopcorn",
  },
  {
    image: projectImg10,
    title: "Interactive Tab Component",
    description: "A lightweight React UI featuring multi-tab switching, toggleable details, functional counters, and instant or 2-second undo.",
    visitLink: "https://gentle-kringle-9c3111.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Tab-Component_in-React",
  },
  {
    image: projectImg11,
    title: "The React Quiz",
    description: "An interactive, timed 15-question React knowledge quiz built with React 18, useReducer, and the Context API—featuring live progress tracking, highscore persistence, and a Netlify serverless API.",
    visitLink: "https://fabulous-pasca-a20da4.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/React-Quiz-9bb87",
  },
  {
    image: projectImg12,
    title: "Atomic Blog",
    description: "Minimalist React blog feed showcasing Context state management, instant filtering, and an interactive post archive.",
    visitLink: "https://ornate-gingersnap-60811c.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Atomic-Blog",
  },
  {
    image: projectImg13,
    title: "Workout Timer",
    description: "A React workout duration calculator that estimates total session time from your selected routine, number of sets, exercise pace, and break length, with quick manual time adjustments and optional audio feedback.",
    visitLink: "https://marvelous-haupia-c45ad5.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Workout-Timer",
  },
  {
    image: projectImg14,
    title: "React-Redux Bank",
    description: "A lightweight banking simulator built with React and Redux Toolkit supporting customer onboarding, multi-currency deposits via live exchange rates, withdrawals, and loan management.",
    visitLink: "https://melodic-kataifi-208e69.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/React_Redux_Bank",
  },
  {
    image: projectImg15,
    title: "UMS — CRUD App in React",
    description: "A responsive User Management CRUD web application built with React, React Router, Axios, and Tailwind CSS, featuring live search by name and full Create, Read, Update, and Delete workflows. Uses a built-in Vite API middleware backed by db.json for zero-setup local development and Vercel Serverless Functions connected to Neon Postgres for persistent cloud storage.",
    visitLink: "https://crud-app-react-mu.vercel.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/CRUD-Application-in-React",
  },
  {
    image: projectImg16,
    title: "React (JavaScript) Code Editor",
    description: "It is a lightweight, browser-based React (JavaScript) code editor built with React, react-simple-code-editor, PrismJS, and Tailwind CSS. It features a clean VS Code Dark+ (prism-vsc-dark-plus) syntax-highlighted editing experience inside a macOS-inspired window with one-click clipboard copying.",
    visitLink: "https://astounding-starburst-f84922.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/reactcodeeditor",
  },
  {
    image: projectImg17,
    title: "Omnifood — Never Cook Again!",
    description: "Omnifood is a responsive landing page for an AI-powered daily healthy meal subscription service, built with HTML5, CSS3, and vanilla JavaScript and served locally via a zero-dependency Node.js static server.",
    visitLink: "https://omnifoodbyabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Omnifood-Never_Cook_Again",
  },
    {
    image: projectImg3,
    title: "ASP.NET Core CRUD & Auth Web Apps",
    description: "ASP.NET Core MVC & Web API — CRUD & Auth Suite Built a multi-project ASP.NET Core (.NET 8/10) showcase featuring full MVC CRUD workflows with Entity Framework Core and SQL Server, Cookie-based Authentication with BCrypt/Identity password hashing, Role-Based Access Control (Admin-protected actions), and a layered RESTful Web API with DTO validation, global exception middleware, and Swagger documentation.",
    visitLink: "https://your-live-site.com",
    githubLink: "https://github.com/your-repo",
  },
  {
    image: projectImg4,
    title: "ExamPDF — JSON-to-PDF MCQ Generator",
    description: "It is a lightweight Python CLI tool built with ReportLab that validates structured JSON multiple-choice question banks and compiles them into formatted A4 study PDFs with bolded correct answers and explanations.",
    visitLink: "https://github.com/TheBinaryNumberSystem/exam_prep_pdf_generator",
    githubLink: "https://github.com/TheBinaryNumberSystem/exam_prep_pdf_generator",
  },
  {
    image: projectImg18,
    title: "WorldWise — Keep Track of Your Adventures!",
    description: "WorldWise is an interactive travel-logging web app built with React, Vite, React Router, and Leaflet. Users can center the map on their current location, click anywhere on the world map to reverse-geocode a city, record visit dates and trip notes, and browse their saved cities and countries—backed by Netlify Functions and Neon Postgres for persistent cloud storage.",
    visitLink: "https://worldwise-byabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/WorldWise---Keep_Track_of_Your_Adventures",
  },
  {
    image: projectImg19,
    title: "Forkify — Search Your Favourite Recipe",
    description: "Forkify is a responsive recipe search and management web application built with vanilla JavaScript (ES Modules, MVC architecture), Sass, and Parcel, powered by the Forkify API v2. Users can search across recipes with paginated results, view preparation times and ingredient lists, dynamically scale servings, bookmark favourites in localStorage, and upload custom recipes.",
    visitLink: "https://forkifybyabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Forkify---Search_Your_Favourite_Recipe",
  },
  {
    image: projectImg21,
    title: "Bankist — When Banking Meets Minimalist",
    description: "A minimalist digital banking landing page built with HTML5, CSS3, and Vanilla JavaScript, featuring smooth navigation, scroll-reveal sections, lazy-loaded images, tabbed operations, a testimonials carousel, and an account sign-up modal.",
    visitLink: "https://bankistbyabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Array_DOM_Bankist",
  },
  {
    image: projectImg22,
    title: "Bankist — Array Concept in JavaScript",
    description: "Bankist App is a minimalist online banking web application built with HTML5, CSS3, and Vanilla JavaScript to practice core ES6+ Array methods (map, filter, reduce, find, some, sort) alongside Numbers, Dates, Intl formatting, and Timers (setTimeout/setInterval). It supports account login, live balance and summary calculations, money transfers, loan requests, movement sorting, and an auto-logout countdown across two versions (v1 for Array fundamentals and main for v2.0 with Intl & timers).",
    visitLink: "https://bankistmain.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Bankist_App--Array_Concept_in_JS/tree/main",
  },
  {
    image: projectImg23,
    title: "The Code Magazine — HTML & CSS Blog",
    description: "A static HTML5 and CSS3 magazine-style blog page built to practice semantic HTML, typography, and modern CSS layouts using Flexbox and CSS Grid, complete with standalone Flexbox and Grid playground pages.",
    visitLink: "https://htmlcssblogpage.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/HTML-Blog",
  },
  {
    image: projectImg24,
    title: "Lisbon Chair Shop — Landing Page",
    description: "A clean, modern static landing page for a Lisbon-based handcrafted chair shop, built with semantic HTML5 and CSS3. The layout uses CSS Grid and Flexbox for structured multi-column sections—including a hero showcase, core product highlights, a customer testimonial banner, and a bestselling chairs catalog (The Laid Back, The Worker Bee, and The Chair 4/2)—styled with Google Fonts (Inter) and inline SVG icons.",
    visitLink: "https://chairshoplandingpage.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Chair-Shop-Landing-Page",
  },
  {
    image: projectImg25,
    title: "Guess My Number",
    description: "Guess My Number! is a retro arcade-style number guessing game built with HTML5, CSS3, and vanilla JavaScript. Players try to guess a randomly generated secret number between 1 and 20, receiving instant high/low hints as their score counts down from 20, with session highscore tracking, dynamic win-state styling, and a one-click reset to play again.",
    visitLink: "https://guessmynumberbyabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Guess_My_Number",
  },
  {
    image: projectImg26,
    title: "Interactive Modal Window",
    description: "It is a lightweight UI component built with HTML5, CSS3, and vanilla JavaScript to demonstrate DOM manipulation and event handling. It lets users trigger a centered modal dialog from multiple buttons over a blurred backdrop overlay and dismiss it seamlessly via the close button, an outside overlay click, or the Escape key.",
    visitLink: "https://modalwindowbyabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Modal_Window---Using_JS",
  },
  {
    image: projectImg27,
    title: "Pig Game — Two-Player Dice Game",
    description: "Pig Game is an interactive two-player turn-based dice game built with HTML5, CSS3, and vanilla JavaScript. Players take turns rolling a six-sided die to accumulate round points—risking a roll of 1 that wipes their current turn score and passes the turn—or holding to bank their points toward the winning target of 100, complete with dynamic active-player highlighting, winner state styling, and instant game reset.",
    visitLink: "https://pig-gamebyabhishek.netlify.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/Pig-Game",
  },
  {
    image: projectImg28,
    title: "Abhishek Goswami — Personal Portfolio with Next.js",
    description: "This is a responsive multi-page personal portfolio website built with Next.js 13, React 18, Tailwind CSS, and Framer Motion. It features smooth page transitions, animated typography and milestone counters, an interactive skills showcase and education timeline, a project gallery, an articles page with hover previews, and a downloadable résumé.",
    visitLink: "https://abhishekgoswamiportfolio.vercel.app",
    githubLink: "https://github.com/TheBinaryNumberSystem/myPortfolio",
  },
];

export default function Projects() {
  const showSkeleton = usePageSkeleton([]);

  return (
    <PageTransition>
      <Show when={!showSkeleton()} fallback={<ProjectsSkeleton />}>
        <div class="page-layout">
        {/* Header */}
        <header class="mb-5 text-center mobile-single-line-header">
          <h1 class="fw-bold display-5 mb-3">Imagination into Reality</h1>
          <p class="text-muted fs-5">
            Transforming ideas into functional, user-centric applications
            through code.
          </p>
        </header>

        {/* Featured Project-One */}
        <FeaturedProjects />

        {/* Project Cards */}
        <div
          style={{
            display: "grid",
            "grid-template-columns": "repeat(auto-fit, minmax(20rem, 20rem))",
            gap: "42px 44px",
            "justify-content": "center",
            "padding-top": "36px",
          }}
        >
          <For each={projects}>
            {(project, index) => {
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
                  { threshold: 0.1 },
                );
                observer.observe(slotRef);
                onCleanup(() => observer.disconnect());
              });

              return (
                <div
                  ref={slotRef}
                  class="project-slot"
                  classList={{ "is-visible": visible() }}
                >
                  <div
                    class="project-reveal"
                    style={{ "transition-delay": `${(index() % 3) * 80}ms` }}
                  >
                    <ProjectCards
                      image={project.image}
                      title={project.title}
                      description={project.description}
                      visitLink={project.visitLink}
                      githubLink={project.githubLink}
                    />
                  </div>
                </div>
              );
            }}
          </For>
        </div>
        </div>
      </Show>
    </PageTransition>
  );
}
