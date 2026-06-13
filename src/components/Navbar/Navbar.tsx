import type { Component } from "solid-js";
import { createSignal, onCleanup, Show } from "solid-js";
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
import Transition from "../Transition/Transition";
import { isTransitioning, setIsTransitioning } from "../../transitionState";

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

    setIsTransitioning(true); // ✅ trigger overlay transition

    // Delay navigation to let the overlay transition sweep across the screen first
    setTimeout(() => {
      navigate(path); // ✅ navigate to different page

      // Keep overlay active until it finishes its transition/reveal
      setTimeout(() => {
        setIsTransitioning(false);
      }, 1000);
    }, 600);
  };

  createEffect(() => {
    if (open()) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    onCleanup(() => {
      document.body.style.overflow = "";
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
          <a href="#" target="_blank" rel="noopener noreferrer">
            <AiFillTwitterCircle />
          </a>
        </li>
        <li>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <AiFillInstagram />
          </a>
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
                <a href="https://github.com/TheBinaryNumberSystem">
                  <AiFillGithub />
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/goswami-abhishek">
                  <AiFillLinkedin />
                </a>
              </li>
              <li>
                <AiFillTwitterCircle />
              </li>
              <li>
                <AiFillInstagram />
              </li>
            </ul>
          </div>
        </>
      )}

      <Show when={isTransitioning()}>
        <Transition />
      </Show>
    </nav>
  );
};

export default Navbar;
