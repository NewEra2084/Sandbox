import { createBrowserRouter, RouterProvider } from "react-router";
import { HomePage } from "./pages/Home";
import { Root } from "./app/layouts/root";
import { DailyPage } from "./pages/Days/DailyPage";
import { Days } from "./app/layouts/days";
import Define from "./pages/Days/Define";

const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/daily", element: <DailyPage /> },
      { path: "/projects", element: <div>Projects</div> },
    ],
  },
  {
    element: <Days />,
    children: [{ path: "/daily/:day", element: <Define /> }],
  },
  { path: "*", element: <div>404</div> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
