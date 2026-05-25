import { RouterProvider } from "react-router";
import { router } from "./routes";

export default function App() {
  // Router v7 with profile page support
  return <RouterProvider router={router} />;
}