import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { Home } from "./components/Home";
import { Pricing } from "./components/Pricing";
import { Features } from "./components/Features";
import { Dashboard } from "./components/Dashboard";
import { Login } from "./components/Login";
import { Signup } from "./components/Signup";
import { Contact } from "./components/Contact";
import { NotFound } from "./components/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "pricing", Component: Pricing },
      { path: "features", Component: Features },
      { path: "dashboard", Component: Dashboard },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
