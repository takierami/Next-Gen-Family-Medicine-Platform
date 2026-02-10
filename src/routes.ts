import { createBrowserRouter } from "react-router";
import Root from "./components/Root";
import Home from "./pages/Home";
import BookAppointment from "./pages/BookAppointment";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "book", Component: BookAppointment },
      { path: "*", Component: Home },
    ],
  },
]);
