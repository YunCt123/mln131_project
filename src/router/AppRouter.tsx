import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import WorkingClass from "../pages/WorkingClass";
import HistoricalMission from "../pages/HistoricalMission";
import About from "../pages/About";
import Quiz from "../pages/Quiz";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/working-class", element: <WorkingClass /> },
      { path: "/historical-mission", element: <HistoricalMission /> },
      { path: "/quiz", element: <Quiz /> },
      { path: "/about", element: <About /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
