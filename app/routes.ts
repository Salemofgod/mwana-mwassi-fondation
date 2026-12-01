import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("pages/HomePage.tsx"),
  route("fondation", "pages/AboutPage.tsx"),
  route("actions", "pages/ActionsPage.tsx"),
  route("faire-un-don", "pages/DonatePage.tsx"),
  route("contact", "pages/ContactPage.tsx"),
  route("hommage", "pages/TributePage.tsx"),
] satisfies RouteConfig;
