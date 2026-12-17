import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./themeState";
import { lazy, Suspense, type Component } from "solid-js";
import { render } from "solid-js/web";
import "./index.css";
import App from "./App.tsx";
import { Router, Route } from "@solidjs/router";
import HomeSkeleton from "./components/Skeleton/HomeSkeleton.tsx";
import AboutSkeleton from "./components/Skeleton/AboutSkeleton.tsx";
import ProjectsSkeleton from "./components/Skeleton/ProjectsSkeleton.tsx";
import BlogsSkeleton from "./components/BlogsSkeleton/BlogsSkeleton.tsx";

const withSkeleton = (
  loader: () => Promise<{ default: Component }>,
  Fallback: Component,
): Component => {
  const LazyPage = lazy(loader);
  return () => (
    <Suspense fallback={<Fallback />}>
      <LazyPage />
    </Suspense>
  );
};

const HomeRoute = withSkeleton(() => import("./pages/Home"), HomeSkeleton);
const AboutRoute = withSkeleton(() => import("./pages/About"), AboutSkeleton);
const ProjectsRoute = withSkeleton(
  () => import("./pages/Projects"),
  ProjectsSkeleton,
);
const BlogsRoute = withSkeleton(() => import("./pages/Blogs.tsx"), BlogsSkeleton);

const root = document.getElementById("root");

render(
  () => (
    <Router root={App}>
      <Route path="/" component={HomeRoute} />
      <Route path="/about" component={AboutRoute} />
      <Route path="/projects" component={ProjectsRoute} />
      <Route path="/blogs" component={BlogsRoute} />
    </Router>
  ),
  root!,
);
// ///////////////////////////////////////////////////////////////////////
