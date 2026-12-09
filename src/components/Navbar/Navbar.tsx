import type { Component } from "solid-js";
import { createSignal, onCleanup } from "solid-js";
import "./Navbar.css";
import Logo from "../Logo/Logo";
import {
  AiFillGithub,
  AiFillInstagram,
  AiFillLinkedin,
  AiFillTwitterCircle,
} from "solid-icons/ai";
import { AiOutlineMenu, AiOutlineClose } from "solid-icons/ai";
import { createEffect } from "solid-js";
import { A, useLocation, useNavigate } from "@solidjs/router";
import { startRouteTransition } from "../../transitionState";
import { theme, toggleTheme } from "../../themeState";
import { MoonIcon, SunIcon } from "../Icons/icons";

const Navbar: Component = () => {
  const [open, setOpen] = createSignal(false);
  const location = useLocation();
  const navigate = useNavigate();

  // 🔥 Close menu whenever route changes
  createEffect(() => {
    location.pathname;
    setOpen(false);
  });

  const closeMenu = () => setOpen(false);

  // const handleNavigate = (e: MouseEvent, path: string) => {
  //   e.preventDefault();
  //   if (location.pathname === path) {
  //     closeMenu();
  //     return;
  //   }

  //   closeMenu();
  //   setIsTransitioning(true);

  //   setTimeout(() => {
  //     navigate(path);
  //     // Wait for remaining transition to finish
  //     setTimeout(() => {
  //       setIsTransitioning(false);
  //     }, 1000);
  //   }, 800);
  // };

  const handleNavigate = (e: MouseEvent, path: string) => {
    e.preventDefault();

    if (location.pathname === path) {
      closeMenu();
      return;
    }

    closeMenu();
    startRouteTransition(path, navigate);
  };

  createEffect(() => {
    if (!open()) return;

    const scrollY = window.scrollY;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    onCleanup(() => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      window.scrollTo(0, scrollY);
    });
  });

  return (
    <nav class="navbar-custom">
      {/* Mobile menu button */}
      <button
        class={`menu-btn ${open() ? "open" : ""}`}
        onClick={() => setOpen(!open())}
        aria-label="Toggle menu"
      >
        <span class="icon menu-icon">
          <AiOutlineMenu />
        </span>
        <span class="icon close-icon">
          <AiOutlineClose />
        </span>
      </button>

      {/* LEFT: Desktop navigation */}
      {/* <ul class="nav-links desktop-only">
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/about">About</a>
        </li>
        <li>
          <a href="/projects">Projects</a>
        </li>
        <li>
          <a href="/blogs">Blogs</a>
        </li>
      </ul> */}
      <ul class="nav-links desktop-only">
        <li>
          <A
            href="/"
            end
            class={location.pathname === "/" ? "active" : ""}
            onClick={(e: MouseEvent) => handleNavigate(e, "/")}
          >
            Home
          </A>
        </li>
        <li>
          <A
            href="/about"
            class={location.pathname === "/about" ? "active" : ""}
            onClick={(e: MouseEvent) => handleNavigate(e, "/about")}
          >
            About
          </A>
        </li>
        <li>
          <A
            href="/projects"
            class={location.pathname === "/projects" ? "active" : ""}
            onClick={(e: MouseEvent) => handleNavigate(e, "/projects")}
          >
            Projects
          </A>
        </li>
        <li>
          <A
            href="/blogs"
            class={location.pathname === "/blogs" ? "active" : ""}
            onClick={(e: MouseEvent) => handleNavigate(e, "/blogs")}
          >
            Blogs
          </A>
        </li>
      </ul>

      {/* CENTER: Logo */}
      <div class="logo-wrapper">
        <Logo />
      </div>

      {/* Mobile-only theme toggle at top-right of header */}
      <button
        type="button"
        class="theme-toggle-btn mobile-theme-btn"
        onClick={toggleTheme}
        aria-label={
          theme() === "dark" ? "Switch to light mode" : "Switch to dark mode"
        }
        title={
          theme() === "dark" ? "Switch to light mode" : "Switch to dark mode"
        }
      >
        {theme() === "dark" ? <SunIcon /> : <MoonIcon />}
      </button>

      {/* RIGHT: Desktop social icons */}
      <ul class="social-links desktop-only">
        <li>
          <a href="https://github.com/TheBinaryNumberSystem" target="_blank" rel="noopener noreferrer">
            <AiFillGithub />
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/goswami-abhishek" target="_blank" rel="noopener noreferrer">
            <AiFillLinkedin />
          </a>
        </li>
        <li>
          <a href="https://x.com/Abhishe69560737" target="_blank" rel="noopener noreferrer">
            <AiFillTwitterCircle />
          </a>
        </li>
        <li>
          <a href="https://www.instagram.com/the_binary_number_system?lqvp=NjVvcjZuNHJkejI3" target="_blank" rel="noopener noreferrer">
            <AiFillInstagram />
          </a>
        </li>
        <li>
          <button
            type="button"
            class="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={
              theme() === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              theme() === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
          >
            {theme() === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
        </li>
      </ul>

      {/* MOBILE ONLY */}
      {open() && (
        <>
          <div class="menu-backdrop" onClick={() => setOpen(false)} />

          <div class="menu-wrapper open">
            <ul class="nav-links">
              <li>
                <A
                  href="/"
                  end
                  class={location.pathname === "/" ? "active" : ""}
                  onClick={(e: MouseEvent) => handleNavigate(e, "/")}
                >
                  Home
                </A>
              </li>
              <li>
                <A
                  href="/about"
                  class={location.pathname === "/about" ? "active" : ""}
                  onClick={(e: MouseEvent) => handleNavigate(e, "/about")}
                >
                  About
                </A>
              </li>
              <li>
                <A
                  href="/projects"
                  class={location.pathname === "/projects" ? "active" : ""}
                  onClick={(e: MouseEvent) => handleNavigate(e, "/projects")}
                >
                  Projects
                </A>
              </li>
              <li>
                <A
                  href="/blogs"
                  class={location.pathname === "/blogs" ? "active" : ""}
                  onClick={(e: MouseEvent) => handleNavigate(e, "/blogs")}
                >
                  Blogs
                </A>
              </li>
            </ul>

            <ul class="social-links">
              <li>
                <a href="https://github.com/TheBinaryNumberSystem" target="_blank" rel="noopener noreferrer">
                  <AiFillGithub />
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/goswami-abhishek" target="_blank" rel="noopener noreferrer">
                  <AiFillLinkedin />
                </a>
              </li>
              <li>
                <a href="https://x.com/Abhishe69560737" target="_blank" rel="noopener noreferrer">
                  <AiFillTwitterCircle />
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/the_binary_number_system?lqvp=NjVvcjZuNHJkejI3" target="_blank" rel="noopener noreferrer">
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </div>
        </>
      )}

    </nav>
  );
};

export default Navbar;
