import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "../App";

const router = createBrowserRouter([
  {
    path: "/",
    element:<App></App>,
  },
  {
    path: "/*",
    element:<h1>404 Not Found</h1>,
  }
]);


export default router;
